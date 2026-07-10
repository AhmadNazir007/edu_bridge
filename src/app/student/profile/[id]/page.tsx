"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Star,
    MapPin,
    Globe,
    Clock,
    DollarSign,
    ArrowLeft,
    CheckCircle2,
    CalendarDays,
    CreditCard,
    MessageSquare,
    School
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export default function ProfilePage() {
    const { id } = useParams();
    const router = useRouter();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [bookingError, setBookingError] = useState("");
    const [isBooking, setIsBooking] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [consultant, setConsultant] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchConsultant = async () => {
            try {
                const res = await fetch(`/api/consultants/${id}`);
                const data = await res.json();
                if (res.ok) {
                    setConsultant(data);
                }
            } catch (error) {
                console.error("Failed to fetch consultant:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchConsultant();
    }, [id]);

    if (isLoading) return <div className="max-w-5xl mx-auto py-20 text-center">Loading specialist profile...</div>;
    if (!consultant) return <div className="max-w-5xl mx-auto py-20 text-center">Consultant not found</div>;

    const services = consultant.services || [];

    const handleBook = (service: any) => {
        setSelectedService(service);
        setSelectedDate("");
        setBookingError("");
        setIsSuccess(false);
        setIsCheckoutOpen(true);
    };

    const handlePayment = async () => {
        setBookingError("");
        setIsBooking(true);

        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: selectedService?.id,
                    date: selectedDate,
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Unable to complete booking");
            }

            setIsSuccess(true);
            setTimeout(() => {
                setIsCheckoutOpen(false);
                setIsSuccess(false);
                setSelectedDate("");
            }, 3000);
        } catch (error) {
            setBookingError(error instanceof Error ? error.message : "Unable to complete booking");
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
            <Button variant="ghost" onClick={() => router.back()} className="w-fit">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Search
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Profile Sidebar */}
                <div className="md:col-span-1 flex flex-col gap-6">
                    <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-b from-primary/5 to-background">
                        <CardHeader className="items-center pb-2">
                            <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                                <AvatarImage src={consultant.avatar} />
                                <AvatarFallback>{consultant.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-2xl mt-4 font-bold">{consultant.name}</CardTitle>
                            <CardDescription className="text-primary font-semibold">{consultant.role}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4" /> {consultant.location}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Globe className="h-4 w-4" /> {consultant.languages?.join(", ")}
                            </div>
                            <div className="flex items-center gap-2 text-amber-500 font-bold">
                                <Star className="h-4 w-4 fill-current" /> {consultant.rating} ({consultant.reviewCount} Reviews)
                            </div>
                            <div className="pt-4 border-t flex flex-wrap gap-2">
                                <Badge variant="secondary">{consultant.specialty}</Badge>
                            </div>

                            {consultant.countries && (
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-muted-foreground uppercase">Countries</p>
                                    <div className="flex flex-wrap gap-1">
                                        {consultant.countries.map((c: string) => (
                                            <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {consultant.universities && (
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-muted-foreground uppercase">Universities</p>
                                    <div className="flex flex-wrap gap-1">
                                        {consultant.universities.map((u: string) => (
                                            <Badge key={u} variant="outline" className="text-[10px] border-primary/30">{u}</Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button className="w-full mt-2 gap-2" variant="outline">
                                        <MessageSquare className="h-4 w-4" /> Contact Consultant
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Message {consultant.name}</DialogTitle>
                                        <DialogDescription>
                                            Send a message to discuss your requirements.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid gap-2">
                                            <label className="text-sm font-medium">Message</label>
                                            <textarea className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="Type your message here..." />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={() => alert("Message sent! (Mock)")}>Send Message</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">About Me</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {consultant.bio}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Services Main View */}
                <div className="md:col-span-2 flex flex-col gap-6">
                    <h2 className="text-2xl font-bold tracking-tight">Available Services</h2>
                    <div className="grid grid-cols-1 gap-4">
                        {services.map((service: any, idx: number) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Card className="hover:border-primary transition-colors cursor-pointer group" onClick={() => handleBook(service)}>
                                    <CardHeader className="flex flex-row items-start justify-between">
                                        <div>
                                            <CardTitle className="group-hover:text-primary transition-colors">{service.title}</CardTitle>
                                            <CardDescription>{service.duration}</CardDescription>
                                        </div>
                                        <div className="text-xl font-bold text-primary">
                                            ${service.price}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {service.description}
                                        </p>
                                    </CardContent>
                                    <CardFooter className="flex justify-between items-center bg-muted/30 py-3 px-6">
                                        <Badge variant="outline" className="border-primary/20 text-xs">{service.type}</Badge>
                                        <Button size="sm">Book Session</Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Checkout Dialog */}
            <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <AnimatePresence mode="wait">
                        {!isSuccess ? (
                            <motion.div
                                key="checkout"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <DialogHeader>
                                    <DialogTitle>Confirm Booking</DialogTitle>
                                    <DialogDescription>
                                        You are booking <strong>{selectedService?.title}</strong> with {consultant.name}.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-6 py-4">
                                    <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <Clock className="h-5 w-5 text-primary" />
                                            <div className="flex flex-col">
                                                <span className="text-xs text-muted-foreground uppercase font-semibold">Duration</span>
                                                <span className="text-sm font-medium">{selectedService?.duration}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <CalendarDays className="h-5 w-5 text-primary" />
                                            <div className="flex flex-col">
                                                <span className="text-xs text-muted-foreground uppercase font-semibold">Status</span>
                                                <span className="text-sm font-medium">Confirmed after booking</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-muted-foreground px-1">Session Date</label>
                                        <Input
                                            type="datetime-local"
                                            value={selectedDate}
                                            onChange={(event) => setSelectedDate(event.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="flex justify-between items-center text-lg font-bold px-1">
                                        <span>Total Amount</span>
                                        <span>${selectedService?.price}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-muted-foreground px-1">Payment Method</label>
                                        <div className="flex items-center gap-3 border p-3 rounded-lg bg-primary/5 border-primary">
                                            <CreditCard className="h-5 w-5 text-primary" />
                                            <span className="text-sm font-medium italic">Demo Card ending in •••• 4242</span>
                                            <CheckCircle2 className="ml-auto h-4 w-4 text-primary" />
                                        </div>
                                    </div>
                                    {bookingError && (
                                        <div className="rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                                            {bookingError}
                                        </div>
                                    )}
                                </div>
                                <DialogFooter>
                                    <Button type="submit" className="w-full h-12 text-lg" onClick={handlePayment} disabled={isBooking || !selectedDate}>
                                        {isBooking ? "Confirming..." : "Complete Secure Payment"}
                                    </Button>
                                </DialogFooter>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-10 gap-4"
                            >
                                <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-2">
                                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                                </div>
                                <h2 className="text-2xl font-bold">Payment Successful!</h2>
                                <p className="text-center text-muted-foreground">
                                    Your session with {consultant.name} has been confirmed. You will receive an email with the meeting link shortly.
                                </p>
                                <Button variant="outline" className="mt-4" onClick={() => setIsCheckoutOpen(false)}>
                                    Close
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </DialogContent>
            </Dialog>
        </div>
    );
}
