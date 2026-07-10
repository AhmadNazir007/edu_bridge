import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser, hashPassword } from "@/lib/auth";

function normalizeList(value: string) {
    return value
        .split(/[,;]/)
        .map((item) => item.trim())
        .filter(Boolean)
        .join(";");
}

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const admin = await getCurrentUser();

        if (!admin || admin.role !== "ADMIN") {
            return NextResponse.json({ error: "Admin access required" }, { status: 403 });
        }

        const { id } = await params;

        // 1. Get the application
        const application = await prisma.application.findUnique({
            where: { id },
        });

        if (!application) {
            return NextResponse.json({ error: "Application not found" }, { status: 404 });
        }

        if (application.status !== "PENDING") {
            return NextResponse.json({ error: "Application is already processed" }, { status: 400 });
        }

        // 2. Start a transaction to ensure atomicity
        const result = await prisma.$transaction(async (tx) => {
            // Update application status
            await tx.application.update({
                where: { id },
                data: { status: "APPROVED" },
            });

            // Find or create user
            let user = await tx.user.findUnique({
                where: { email: application.email },
            });

            if (!user) {
                user = await tx.user.create({
                    data: {
                        email: application.email,
                        name: `${application.firstName} ${application.lastName}`,
                        password: await hashPassword("changeme"),
                        role: "CONSULTANT",
                    },
                });
            } else {
                // Update existing user role to CONSULTANT
                user = await tx.user.update({
                    where: { id: user.id },
                    data: { role: "CONSULTANT" },
                });
            }

            const consultantData = {
                specialty: application.specialty,
                bio: application.bio,
                location: application.location,
                languages: "English",
                countries: normalizeList(application.countries),
                universities: normalizeList(application.universities),
            };

            // Create or update the Consultant profile. A user can only have one.
            const consultant = await tx.consultant.upsert({
                where: { userId: user.id },
                update: consultantData,
                create: {
                    userId: user.id,
                    ...consultantData,
                },
            });

            return { user, consultant };
        });

        return NextResponse.json({
            message: "Application approved and consultant profile created",
            consultantId: result.consultant.id
        });
    } catch (error) {
        console.error("Approval error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
