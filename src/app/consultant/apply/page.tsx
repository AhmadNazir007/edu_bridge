"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    Clock,
    FileText,
    User,
    Mail,
    Briefcase,
    AlertCircle,
    Lock
} from "lucide-react";
import { usePerspective } from "@/context/perspective-context";

export default function ApplyPage() {
    const [step, setStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const { setPerspective } = usePerspective();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        location: "",
        specialty: "",
        experience: "",
        countries: "",
        universities: "",
        bio: ""
    });

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const res = await fetch("/api/consultant/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                setIsSubmitted(true);
                // Auto-switch perspective to consultant after a short delay
                setTimeout(() => {
                    setPerspective("consultant");
                }, 2000);
            } else {
                setError(data.error || "Failed to submit application. Please try again.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            setError("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    return (
        <div className="max-w-2xl mx-auto py-10">
            <AnimatePresence mode="wait">
                {!isSubmitted ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="mb-8 flex items-center justify-between px-2">
                                {[1, 2, 3].map((s) => (
                                    <div key={s} className="flex items-center gap-2">
                                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s ? 'bg-primary text-primary-foreground' : step > s ? 'bg-green-100 text-green-700' : 'bg-muted text-muted-foreground'}`}>
                                            {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
                                        </div>
                                        <span className={`text-xs font-semibold uppercase tracking-wider hidden sm:block ${step === s ? 'text-primary' : 'text-muted-foreground'}`}>
                                            {s === 1 ? "Account" : s === 2 ? "Professional" : "Review"}
                                        </span>
                                        {s < 3 && <div className="h-[1px] w-8 bg-muted sm:w-16" />}
                                    </div>
                                ))}
                            </div>

                            <Card className="border-2 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Become a Consultant</CardTitle>
                                    <CardDescription>Join our platform and help students achieve their dreams.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {error && (
                                        <div className="rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                                            {error}
                                        </div>
                                    )}

                                    {step === 1 && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="firstName">First Name</Label>
                                                    <Input id="firstName" placeholder="John" value={formData.firstName} onChange={handleChange} required />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="lastName">Last Name</Label>
                                                    <Input id="lastName" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
                                                </div>
                                            </div>
                                            <div className="border-t pt-4">
                                                <div className="flex items-center gap-2 text-sm font-semibold">
                                                    <Lock className="h-4 w-4 text-primary" />
                                                    Account details
                                                </div>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    These credentials are used to log in after admin approval.
                                                </p>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Work Email</Label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input id="email" type="email" placeholder="john@example.com" className="pl-10" value={formData.email} onChange={handleChange} required />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="password">Account Password</Label>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input id="password" type="password" className="pl-10" value={formData.password} onChange={handleChange} required minLength={8} />
                                                </div>
                                                <p className="text-[10px] text-muted-foreground">Use this password to log in after your application is approved.</p>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input id="confirmPassword" type="password" className="pl-10" value={formData.confirmPassword} onChange={handleChange} required minLength={8} />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="location">Base Location</Label>
                                                <Input id="location" placeholder="e.g. London, UK" value={formData.location} onChange={handleChange} required />
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 2 && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="specialty">Primary Role / Specialty</Label>
                                                <Select onValueChange={(v) => setFormData(prev => ({ ...prev, specialty: v }))} value={formData.specialty}>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select specialty" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Visa Specialist">Visa Specialist</SelectItem>
                                                        <SelectItem value="Admission Consultant">Admission Consultant</SelectItem>
                                                        <SelectItem value="Study Abroad Advisor">Study Abroad Advisor</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="experience">Years of Experience</Label>
                                                <Input id="experience" type="number" placeholder="5" value={formData.experience} onChange={handleChange} required />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="countries">Countries Offering Services In</Label>
                                                <Input id="countries" placeholder="e.g. USA, Canada, UK" value={formData.countries} onChange={handleChange} required />
                                                <p className="text-[10px] text-muted-foreground">Separate countries with commas</p>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="universities">Universities You Specialize In</Label>
                                                <Input id="universities" placeholder="e.g. Harvard, MIT, Oxford" value={formData.universities} onChange={handleChange} required />
                                                <p className="text-[10px] text-muted-foreground">Separate universities with commas</p>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="bio">Professional Bio</Label>
                                                <Textarea id="bio" placeholder="Tell us about your background and success rate..." className="min-h-[100px]" value={formData.bio} onChange={handleChange} required />
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 3 && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                            <div className="p-4 rounded-lg bg-muted/50 border border-dashed flex flex-col gap-3">
                                                <div className="flex items-center gap-3 text-sm">
                                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                    <span>Identity verification passed</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-sm">
                                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                    <span>Email address verified</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-sm">
                                                    <AlertCircle className="h-4 w-4 text-amber-600" />
                                                    <span>Professional credentials pending review</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-muted-foreground text-center px-4">
                                                By submitting, you agree to our Terms of Service and Consultant Code of Conduct.
                                            </p>
                                        </motion.div>
                                    )}
                                </CardContent>
                                <CardFooter className="flex justify-between border-t mt-4 pt-6">
                                    {step > 1 ? (
                                        <Button type="button" variant="outline" onClick={handleBack}>Back</Button>
                                    ) : (
                                        <div />
                                    )}
                                    {step < 3 ? (
                                        <Button type="button" onClick={handleNext}>Next Step</Button>
                                    ) : (
                                        <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                                            {isSubmitting ? "Submitting..." : "Submit Application"}
                                        </Button>
                                    )}
                                </CardFooter>
                            </Card>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="pending"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center p-12 text-center"
                    >
                        <div className="relative mb-8">
                            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                            <div className="relative h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                                <Clock className="h-12 w-12 text-primary animate-pulse" />
                            </div>
                        </div>

                        <h2 className="text-3xl font-extrabold mb-4 tracking-tight">Application Under Review</h2>
                        <p className="text-xl text-muted-foreground max-w-md mx-auto mb-8">
                            Thank you for applying to edu_bridge! Our team is currently reviewing your professional background.
                        </p>

                        <div className="grid grid-cols-1 gap-4 w-full max-w-md">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border text-sm text-left">
                                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                                    <FileText className="h-5 w-5 text-green-700" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Application Received</h4>
                                    <p className="text-muted-foreground">Today, 11:45 AM</p>
                                </div>
                                <CheckCircle2 className="ml-auto h-5 w-5 text-green-600" />
                            </div>

                            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border text-sm text-left">
                                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                    <User className="h-5 w-5 text-blue-700" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Background Check</h4>
                                    <p className="text-muted-foreground">In Progress</p>
                                </div>
                                <div className="ml-auto h-2 w-16 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-600 animate-slide" style={{ width: '40%' }} />
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-dashed text-sm text-left opacity-60">
                                <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                                    <Briefcase className="h-5 w-5 text-gray-700" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Final Approval</h4>
                                    <p className="text-muted-foreground">Pending Phase 2</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
