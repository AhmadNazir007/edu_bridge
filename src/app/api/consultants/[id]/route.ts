import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const consultant = await prisma.consultant.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        name: true,
                        avatar: true,
                        role: true,
                    }
                },
                services: true
            }
        });

        if (!consultant) {
            return NextResponse.json({ error: "Consultant not found" }, { status: 404 });
        }

        // Flatten for frontend
        const flattened = {
            id: consultant.id,
            name: consultant.user.name,
            avatar: consultant.user.avatar,
            role: consultant.user.role,
            specialty: consultant.specialty,
            rating: consultant.rating,
            reviewCount: consultant.reviewCount,
            bio: consultant.bio,
            location: consultant.location,
            languages: consultant.languages?.split(";"),
            countries: consultant.countries?.split(";"),
            universities: consultant.universities?.split(";"),
            services: consultant.services
        };

        return NextResponse.json(flattened);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch consultant" }, { status: 500 });
    }
}
