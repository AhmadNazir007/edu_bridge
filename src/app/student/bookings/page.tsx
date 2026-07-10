"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Booking = {
    id: string;
    date: string;
    status: string;
    service: {
        title: string;
        duration: string;
        price: number;
        consultant: {
            id: string;
            user: {
                name: string;
                avatar?: string | null;
            };
        };
    };
};

export default function StudentBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await fetch("/api/bookings");
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || "Unable to load bookings");
                }

                setBookings(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unable to load bookings");
            } finally {
                setIsLoading(false);
            }
        };

        fetchBookings();
    }, []);

    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
                <p className="text-muted-foreground">Track your confirmed sessions with consultants.</p>
            </div>

            {isLoading && (
                <div className="grid gap-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <Card key={index} className="h-36 animate-pulse bg-muted/40" />
                    ))}
                </div>
            )}

            {!isLoading && error && (
                <Card className="border-destructive/30 bg-destructive/5">
                    <CardHeader>
                        <CardTitle>Could not load bookings</CardTitle>
                        <CardDescription>{error}</CardDescription>
                    </CardHeader>
                </Card>
            )}

            {!isLoading && !error && bookings.length === 0 && (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
                        <CalendarDays className="h-10 w-10 text-muted-foreground" />
                        <div>
                            <h2 className="text-xl font-semibold">No bookings yet</h2>
                            <p className="mt-1 text-sm text-muted-foreground">Find a consultant and book your first session.</p>
                        </div>
                        <Button asChild>
                            <Link href="/student/search">
                                <Search className="mr-2 h-4 w-4" />
                                Find Consultants
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            )}

            {!isLoading && !error && bookings.length > 0 && (
                <div className="grid gap-4">
                    {bookings.map((booking) => (
                        <Card key={booking.id}>
                            <CardHeader className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                <div>
                                    <CardTitle>{booking.service.title}</CardTitle>
                                    <CardDescription>
                                        With {booking.service.consultant.user.name}
                                    </CardDescription>
                                </div>
                                <Badge variant="secondary">{booking.status}</Badge>
                            </CardHeader>
                            <CardContent className="grid gap-4 text-sm md:grid-cols-3">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <CalendarDays className="h-4 w-4" />
                                    {new Date(booking.date).toLocaleString()}
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    {booking.service.duration}
                                </div>
                                <div className="font-semibold text-primary">${booking.service.price}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
