import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const admin = await getCurrentUser();

        if (!admin || admin.role !== "ADMIN") {
            return NextResponse.json({ error: "Admin access required" }, { status: 403 });
        }

        const { id } = await params;

        // 1. Get the consultant to find the userId
        const consultant = await prisma.consultant.findUnique({
            where: { id },
            select: { userId: true }
        });

        if (!consultant) {
            return NextResponse.json({ error: "Consultant not found" }, { status: 404 });
        }

        // 2. Start a transaction
        await prisma.$transaction(async (tx) => {
            // Delete bookings first (handle dependencies)
            // Note: In a production app, we might want to archive these instead
            await tx.booking.deleteMany({
                where: { service: { consultantId: id } }
            });

            // Delete services
            await tx.service.deleteMany({
                where: { consultantId: id }
            });

            // Delete the consultant profile
            await tx.consultant.delete({
                where: { id }
            });

            // Update the user role back to STUDENT
            await tx.user.update({
                where: { id: consultant.userId },
                data: { role: "STUDENT" }
            });
        });

        return NextResponse.json({ message: "Consultant removed successfully" });
    } catch (error) {
        console.error("Removal error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
