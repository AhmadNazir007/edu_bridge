"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, ArrowLeft, Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function StudentLoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget as HTMLFormElement);
        const email = formData.get("email");
        const password = formData.get("password");

        try {
            const res = await fetch("/api/student/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Login failed");
            }

            const nextPath = new URLSearchParams(window.location.search).get("next");
            const roleHome = data.user?.role === "CONSULTANT"
                ? "/consultant/dashboard"
                : data.user?.role === "ADMIN"
                    ? "/admin/dashboard"
                    : "/";

            window.location.href = nextPath || roleHome;
        } catch (err: any) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    return (
        <div className="container relative flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0 min-h-[calc(100vh-4rem)]">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-primary" />
                <div className="relative z-20 flex items-center text-lg font-medium">
                    <GraduationCap className="mr-2 h-6 w-6" />
                    Edu Bridge
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;This platform has been a game-changer for my study abroad journey. I found the perfect consultant in minutes.&rdquo;
                        </p>
                        <footer className="text-sm">Sofia Rodriguez, NYU '27</footer>
                    </blockquote>
                </div>
            </div>
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">Student Login</h1>
                        <p className="text-sm text-muted-foreground">
                            Enter your email below to access your account
                        </p>
                    </div>
                    {error && (
                        <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-md text-center">
                            {error}
                        </div>
                    )}
                    <Card className="border-2 shadow-lg">
                        <form onSubmit={handleLogin}>
                            <CardHeader>
                                <CardTitle>Welcome back</CardTitle>
                                <CardDescription>Login to manage your bookings and messages.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input id="email" name="email" type="email" placeholder="name@example.com" className="pl-10" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password">Password</Label>
                                        <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input id="password" name="password" type="password" className="pl-10" required />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex flex-col space-y-4">
                                <Button className="w-full" type="submit" disabled={isLoading}>
                                    {isLoading ? "Signing in..." : "Sign In"}
                                </Button>
                                <p className="text-sm text-center text-muted-foreground">
                                    Don't have an account?{" "}
                                    <Link href="/student/register" className="text-primary font-medium hover:underline">
                                        Register
                                    </Link>
                                </p>
                            </CardFooter>
                        </form>
                    </Card>
                    <Link href="/" className="inline-flex items-center justify-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
