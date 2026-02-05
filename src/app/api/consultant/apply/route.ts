import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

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
            bio
        } = body;

        if (!firstName || !lastName || !email || !specialty) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const application = await prisma.application.create({
            data: {
                firstName,
                lastName,
                email,
                location,
                specialty,
                experience: parseInt(experience) || 0,
                countries,
                universities,
                bio,
            },
        });

        return NextResponse.json(
            { message: "Application submitted successfully", id: application.id },
            { status: 201 }
        );
    } catch (error) {
        console.error("Application submission error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
