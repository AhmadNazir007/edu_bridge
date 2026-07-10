import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
    try {
        const user = await getCurrentUser();

        if (!user || user.role !== "ADMIN") {
            return NextResponse.json({ error: "Admin access required" }, { status: 403 });
        }

        const applications = await prisma.application.findMany({
            where: {
                status: "PENDING"
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        // Map to format expected by the frontend
        const formatted = applications.map(app => ({
            id: app.id,
            name: `${app.firstName} ${app.lastName}`,
            role: app.specialty,
            date: app.createdAt.toISOString().split('T')[0],
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${app.firstName}`,
            email: app.email
        }));

        return NextResponse.json(formatted);
    } catch (error) {
        console.error("Failed to fetch applications:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
