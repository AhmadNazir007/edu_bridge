"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Mail, BookOpen, Calendar, Settings } from "lucide-react";

export default function StudentProfilePage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
                <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student" />
                    <AvatarFallback>ST</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">John Student</h1>
                            <p className="text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="h-4 w-4" /> Toronto, Canada
                            </p>
                        </div>
                        <Button className="gap-2">
                            <Settings className="h-4 w-4" /> Edit Profile
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="gap-1">
                            <GraduationCap className="h-3 w-3" /> High School Senior
                        </Badge>
                        <Badge variant="secondary" className="gap-1">
                            <BookOpen className="h-3 w-3" /> Interested in STEM
                        </Badge>
                        <Badge variant="outline">Target: Ivy League</Badge>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Upcoming Sessions</CardTitle>
                        <CardDescription>Your scheduled consultations and workshops.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg bg-primary/5 border-primary/20">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/10 p-2 rounded-md">
                                    <Calendar className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold">US Visa SOP Workshop</p>
                                    <p className="text-sm text-muted-foreground">with Sarah Jenkins</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-medium">Jan 28, 2026</p>
                                <p className="text-xs text-muted-foreground">10:00 AM EST</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center p-8 border border-dashed rounded-lg text-muted-foreground">
                            No other upcoming sessions.
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>My Progress</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span>University Research</span>
                                <span>80%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-primary rounded-full transition-all" style={{ width: '80%' }} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span>Document Prep</span>
                                <span>45%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-yellow-500 rounded-full transition-all" style={{ width: '45%' }} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span>Application Submission</span>
                                <span>10%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full">
                                <div className="h-full bg-red-500 rounded-full transition-all" style={{ width: '10%' }} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
