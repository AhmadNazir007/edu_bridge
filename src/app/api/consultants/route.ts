import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const consultants = await prisma.consultant.findMany({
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

        // Flatten for frontend
        const flattened = consultants.map((c: any) => ({
            id: c.id,
            name: c.user.name,
            avatar: c.user.avatar,
            role: c.user.role,
            specialty: c.specialty,
            rating: c.rating,
            reviewCount: c.reviewCount,
            bio: c.bio,
            location: c.location,
            languages: c.languages ? c.languages.split(";") : [],
            countries: c.countries ? c.countries.split(";") : [],
            universities: c.universities ? c.universities.split(";") : [],
            services: c.services || [],
        }));

        return NextResponse.json(flattened);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch consultants" }, { status: 500 });
    }
}
