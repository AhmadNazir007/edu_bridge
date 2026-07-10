import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
    const user = await getCurrentUser();

    if (!user) {
        return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
        where: user.role === "CONSULTANT"
            ? { service: { consultant: { userId: user.id } } }
            : { studentId: user.id },
        orderBy: { date: "desc" },
        include: {
            service: {
                include: {
                    consultant: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true,
                                    avatar: true,
                                },
                            },
                        },
                    },
                },
            },
            student: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    avatar: true,
                },
            },
        },
    });

    return NextResponse.json(bookings);
}

export async function POST(request: Request) {
    const user = await getCurrentUser();

    if (!user) {
        return NextResponse.json({ error: "Please log in before booking a session." }, { status: 401 });
    }

    if (user.role !== "STUDENT") {
        return NextResponse.json({ error: "Only students can book sessions." }, { status: 403 });
    }

    try {
        const body = await request.json();
        const serviceId = typeof body.serviceId === "string" ? body.serviceId : "";
        const bookingDate = body.date ? new Date(body.date) : null;

        if (!serviceId || !bookingDate || Number.isNaN(bookingDate.getTime())) {
            return NextResponse.json({ error: "Service and booking date are required." }, { status: 400 });
        }

        if (bookingDate.getTime() < Date.now()) {
            return NextResponse.json({ error: "Please choose a future booking date." }, { status: 400 });
        }

        const service = await prisma.service.findUnique({
            where: { id: serviceId },
            select: { id: true },
        });

        if (!service) {
            return NextResponse.json({ error: "Service not found." }, { status: 404 });
        }

        const booking = await prisma.booking.create({
            data: {
                studentId: user.id,
                serviceId,
                date: bookingDate,
                status: "CONFIRMED",
            },
            include: {
                service: {
                    include: {
                        consultant: {
                            include: {
                                user: {
                                    select: {
                                        id: true,
                                        name: true,
                                        avatar: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });

        return NextResponse.json({ message: "Booking confirmed", booking }, { status: 201 });
    } catch (error) {
        console.error("Booking creation error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
