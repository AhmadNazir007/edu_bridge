"use client";

import { useState, useEffect } from "react";
import {
    ShieldCheck,
    Users,
    CheckCircle2,
    XCircle,
    AlertCircle,
    BarChart3,
    Globe,
    MoreHorizontal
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";

export default function AdminDashboard() {
    const [pendingApprovals, setPendingApprovals] = useState<any[]>([]);
    const [activeConsultants, setActiveConsultants] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isConsultantsLoading, setIsConsultantsLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await fetch("/api/admin/applications");
                const data = await res.json();
                setPendingApprovals(data);
            } catch (error) {
                console.error("Failed to fetch applications:", error);
            } finally {
                setIsLoading(false);
            }
        };

        const fetchConsultants = async () => {
            try {
                const res = await fetch("/api/consultants");
                const data = await res.json();
                setActiveConsultants(data);
            } catch (error) {
                console.error("Failed to fetch consultants:", error);
            } finally {
                setIsConsultantsLoading(false);
            }
        };

        fetchApplications();
        fetchConsultants();
    }, []);

    const handleApprove = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/applications/${id}/approve`, {
                method: "POST",
            });
            if (res.ok) {
                setPendingApprovals(prev => prev.filter(p => p.id !== id));
                // Show success toast or alert if available
            } else {
                const data = await res.json();
                alert(data.error || "Failed to approve application");
            }
        } catch (error) {
            console.error("Approval error:", error);
            alert("An error occurred during approval");
        }
    };

    const handleRemove = async (id: string) => {
        if (!confirm("Are you sure you want to remove this consultant? This will revert their user role to student and delete their profile.")) {
            return;
        }

        try {
            const res = await fetch(`/api/admin/consultants/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setActiveConsultants(prev => prev.filter(c => c.id !== id));
            } else {
                const data = await res.json();
                alert(data.error || "Failed to remove consultant");
            }
        } catch (error) {
            console.error("Removal error:", error);
            alert("An error occurred during removal");
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
                    <p className="text-muted-foreground">Monitor platform health and manage approvals.</p>
                </div>
                <Badge variant="outline" className="px-4 py-1 border-primary/20 text-primary bg-primary/5 text-sm font-semibold">
                    SYSTEM ONLINE
                </Badge>
            </div>

            {/* Admin Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Active Consultants", value: "542", color: "text-blue-600", trend: "+12% this month" },
                    { label: "Total Students", value: "12,840", color: "text-primary", trend: "+5% this month" },
                    { label: "Pending Approvals", value: isLoading ? "..." : pendingApprovals.length.toString(), color: "text-amber-600", trend: "Needs attention" },
                ].map((stat) => (
                    <Card key={stat.label}>
                        <CardHeader className="pb-2">
                            <CardDescription className="text-xs uppercase font-bold tracking-widest">{stat.label}</CardDescription>
                            <CardTitle className={`text-3xl font-black ${stat.color}`}>{stat.value}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xs font-semibold flex items-center gap-1 opacity-70">
                                <BarChart3 className="h-3 w-3" /> {stat.trend}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Pending Approvals Table */}
            <Card className="border-2 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/20">
                    <div>
                        <CardTitle>Pending Consultant Approvals</CardTitle>
                        <CardDescription>Review and approve new consultants joining the platform.</CardDescription>
                    </div>
                    <AlertCircle className="h-5 w-5 text-amber-500" />
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/30">
                                <TableHead className="w-[300px]">Consultant</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Applied On</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-40 text-center text-muted-foreground animate-pulse">
                                        Loading applications...
                                    </TableCell>
                                </TableRow>
                            ) : pendingApprovals.map((p) => (
                                <TableRow key={p.id} className="hover:bg-muted/10 transition-colors">
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10 border">
                                                <AvatarImage src={p.avatar} />
                                                <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="font-bold">{p.name}</span>
                                                <span className="text-xs text-muted-foreground">{p.email}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="font-medium">{p.role}</Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{p.date}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => setPendingApprovals(prev => prev.filter(curr => curr.id !== p.id))}
                                            >
                                                <XCircle className="h-4 w-4 mr-1" /> Reject
                                            </Button>
                                            <Button
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-700 text-white"
                                                onClick={() => handleApprove(p.id)}
                                            >
                                                <CheckCircle2 className="h-4 w-4 mr-1" /> Approve
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {!isLoading && pendingApprovals.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-40 text-center">
                                        <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                                            <CheckCircle2 className="h-8 w-8 text-green-500" />
                                            <p className="font-medium">All applications have been processed.</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Active Consultants Directory */}
            <Card className="border-2 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/20">
                    <div>
                        <CardTitle>Consultant Management</CardTitle>
                        <CardDescription>Manage active consultants listed on the marketplace.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/30">
                                <TableHead className="w-[300px]">Consultant</TableHead>
                                <TableHead>Specialty</TableHead>
                                <TableHead>Countries</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isConsultantsLoading ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-40 text-center text-muted-foreground animate-pulse">
                                        Loading consultants...
                                    </TableCell>
                                </TableRow>
                            ) : activeConsultants.map((c) => (
                                <TableRow key={c.id} className="hover:bg-muted/10 transition-colors">
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10 border">
                                                <AvatarImage src={c.avatar} />
                                                <AvatarFallback>{c.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-bold">{c.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{c.specialty}</Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{c.countries?.join(", ") || "N/A"}</TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            className="h-8 gap-1"
                                            onClick={() => handleRemove(c.id)}
                                        >
                                            <XCircle className="h-4 w-4" /> Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {!isConsultantsLoading && activeConsultants.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-40 text-center">
                                        <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                                            <Users className="h-8 w-8 opacity-20" />
                                            <p className="font-medium">No active consultants found.</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Platform Activity Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Recent Platform Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { text: "New service created by Elena Rodriguez", time: "10m ago", icon: Globe },
                            { text: "Student booking completed for US Visa Workshop", time: "45m ago", icon: CheckCircle2 },
                            { text: "System maintenance scheduled for Sunday", time: "4h ago", icon: ShieldCheck },
                        ].map((activity, idx) => (
                            <div key={idx} className="flex gap-4 items-start text-sm border-b pb-3 last:border-0 last:pb-0">
                                <div className="mt-0.5">
                                    <activity.icon className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">{activity.text}</p>
                                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/10">
                    <CardHeader>
                        <CardTitle className="text-lg">Platform Health</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                                <span>API Performance</span>
                                <span className="text-green-600">99.9%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: '99.9%' }} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                                <span>Database Load</span>
                                <span className="text-blue-600">24%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '24%' }} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                                <span>Storage Growth</span>
                                <span className="text-purple-600">68%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: '68%' }} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
