"use client";

import { useState, useEffect } from "react";
import { usePerspective } from "@/context/perspective-context";
import {
    LayoutDashboard,
    PlusCircle,
    FileText,
    History,
    Settings,
    MoreVertical,
    Star,
    Users,
    DollarSign,
    TrendingUp,
    MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function ConsultantDashboard() {
    const { perspective } = usePerspective();
    const [services, setServices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMyData = async () => {
            try {
                // For demo, we fetch a specific consultant's profile (e.g., 'c1')
                const res = await fetch("/api/consultants/c1");
                const data = await res.json();
                if (res.ok) {
                    setServices(data.services || []);
                }
            } catch (error) {
                console.error("Dashboard fetch error:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMyData();
    }, []);

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Consultant Dashboard</h1>
                    <p className="text-muted-foreground">Manage your services and track your performance.</p>
                </div>
                <Button className="gap-2">
                    <PlusCircle className="h-4 w-4" /> Create New Service
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Revenue", value: "$4,250", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
                    { label: "Active Clients", value: "18", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
                    { label: "Avg. Rating", value: "4.9", icon: Star, color: "text-amber-600", bg: "bg-amber-100" },
                    { label: "Completion Rate", value: "98%", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
                ].map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                                        <h3 className="text-2xl font-bold">{stat.value}</h3>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Services List */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>My Services</CardTitle>
                        <CardDescription>Live services currently available to students.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service Name</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Bookings</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {services.map((service) => (
                                    <TableRow key={service.id}>
                                        <TableCell className="font-medium">{service.title}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                                                {service.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>${service.price}</TableCell>
                                        <TableCell>{service.bookings}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Recent Messages */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Messages</CardTitle>
                        <CardDescription>Direct inquiries from students.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        {[
                            { name: "John Doe", msg: "I had a question about the Ivy League coaching...", time: "2h ago" },
                            { name: "Alice Smith", msg: "Is there any availability for a visa mock interview tomorrow?", time: "5h ago" },
                            { name: "Li Wang", msg: "Thanks for the session yesterday! It was very helpful.", time: "1d ago" },
                        ].map((chat, idx) => (
                            <div key={idx} className="flex flex-col gap-1 border-b pb-3 last:border-0 last:pb-0">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-sm">{chat.name}</span>
                                    <span className="text-xs text-muted-foreground">{chat.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-1">{chat.msg}</p>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full mt-2">View All Messages</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
