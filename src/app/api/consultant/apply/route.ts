import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth";

function normalizeEmail(email: string) {
    return email.trim().toLowerCase();
}

function normalizeList(value: string) {
    return value
        .split(/[,;]/)
        .map((item) => item.trim())
        .filter(Boolean)
        .join(";");
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            firstName,
            lastName,
            email,
            location,
            specialty,
            experience,
            countries,
            universities,
            bio,
            password,
            confirmPassword
        } = body;

        if (!firstName || !lastName || !email || !specialty || !password || !confirmPassword) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        if (password !== confirmPassword) {
            return NextResponse.json(
                { error: "Passwords do not match" },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                { error: "Password must be at least 8 characters" },
                { status: 400 }
            );
        }

        const normalizedEmail = normalizeEmail(email);
        const existingPendingApplication = await prisma.application.findFirst({
            where: {
                email: normalizedEmail,
                status: "PENDING",
            },
        });

        if (existingPendingApplication) {
            return NextResponse.json(
                { error: "You already have a pending consultant application." },
                { status: 400 }
            );
        }

        const application = await prisma.$transaction(async (tx) => {
            const existingUser = await tx.user.findUnique({
                where: { email: normalizedEmail },
            });

            if (existingUser) {
                const passwordMatches = await verifyPassword(password, existingUser.password);

                if (!passwordMatches) {
                    throw new Error("INVALID_EXISTING_PASSWORD");
                }

                if (!existingUser.password.startsWith("scrypt$")) {
                    await tx.user.update({
                        where: { id: existingUser.id },
                        data: { password: await hashPassword(password) },
                    });
                }
            } else {
                await tx.user.create({
                    data: {
                        email: normalizedEmail,
                        password: await hashPassword(password),
                        name: `${firstName} ${lastName}`,
                        role: "STUDENT",
                    },
                });
            }

            return tx.application.create({
                data: {
                    firstName,
                    lastName,
                    email: normalizedEmail,
                    location,
                    specialty,
                    experience: parseInt(experience) || 0,
                    countries: normalizeList(countries),
                    universities: normalizeList(universities),
                    bio,
                },
            });
        });

        return NextResponse.json(
            { message: "Application submitted successfully", id: application.id },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof Error && error.message === "INVALID_EXISTING_PASSWORD") {
            return NextResponse.json(
                { error: "An account already exists with this email. Enter that account password to apply." },
                { status: 401 }
            );
        }

        console.error("Application submission error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
