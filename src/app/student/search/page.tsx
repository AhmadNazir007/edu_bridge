"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { Search as SearchIcon, Filter, Star, MapPin, Globe, School } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [consultants, setConsultants] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchConsultants = async () => {
            try {
                const res = await fetch("/api/consultants");
                const data = await res.json();

                if (Array.isArray(data)) {
                    setConsultants(data);
                } else {
                    console.error("Received invalid data format:", data);
                    setError("Unable to load consultants. Please try again later.");
                }
            } catch (err) {
                console.error("Failed to fetch consultants:", err);
                setError("A connection error occurred.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchConsultants();
    }, []);

    const categories = ["All", "Visa", "Admission", "Study Abroad"];

    const filteredConsultants = consultants.filter(consultant => {
        if (!consultant) return false;

        const name = consultant.name || "";
        const specialty = consultant.specialty || "";

        const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            specialty.toLowerCase().includes(searchQuery.toLowerCase());

        const services = Array.isArray(consultant.services) ? consultant.services : [];
        const matchesFilter = selectedCategory === "All" || services.some((s: any) => s.type === selectedCategory);

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
            <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Find Your Expert</h1>
                <p className="text-muted-foreground">Browse through our verified consultants to get started on your journey.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center bg-card p-4 rounded-xl border shadow-sm sticky top-20 z-20">
                <div className="relative flex-1 w-full">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name, specialty, or university..."
                        className="pl-10 h-11"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                    {categories.map(category => (
                        <Button
                            key={category}
                            variant={selectedCategory === category ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedCategory(category)}
                            className="rounded-full whitespace-nowrap"
                        >
                            {category}
                        </Button>
                    ))}
                </div>
            </div>

            {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive p-8 rounded-2xl text-center">
                    <p className="font-bold text-lg mb-2">Oops! Something went wrong.</p>
                    <p>{error}</p>
                </div>
            )}

            {!error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, i) => (
                            <Card key={i} className="animate-pulse h-64 bg-muted/50" />
                        ))
                    ) : (
                        filteredConsultants.map((consultant, idx) => (
                            <motion.div
                                key={consultant.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow border-2 hover:border-primary/20 group">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Avatar className="h-16 w-16 border-2 border-background shadow-md">
                                            <AvatarImage src={consultant.avatar} />
                                            <AvatarFallback>{consultant.name?.charAt(0) || "U"}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <CardTitle className="text-xl group-hover:text-primary transition-colors">{consultant.name}</CardTitle>
                                            <CardDescription className="font-medium text-primary/80">{consultant.role}</CardDescription>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex flex-col gap-4">
                                        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                                            {consultant.bio}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-none">
                                                {consultant.specialty}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center justify-between text-sm mt-2">
                                            <div className="flex items-center gap-1 text-amber-500 font-bold">
                                                <Star className="h-4 w-4 fill-current" />
                                                {consultant.rating} <span className="text-muted-foreground font-normal">({consultant.reviewCount})</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-muted-foreground">
                                                <MapPin className="h-4 w-4" />
                                                {consultant.location}
                                            </div>
                                        </div>
                                    </CardContent>
                                    <CardFooter className="border-t pt-4">
                                        <Button className="w-full group/btn" asChild>
                                            <Link href={`/student/profile/${consultant.id}`}>
                                                View Profile
                                                <SearchIcon className="ml-2 h-4 w-4 transition-transform group-hover/btn:scale-110" />
                                            </Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>
            )}

            {filteredConsultants.length === 0 && !isLoading && !error && (
                <div className="text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed">
                    <p className="text-xl font-semibold text-muted-foreground">No consultants found matching your criteria.</p>
                    <Button variant="link" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
                        Clear all filters
                    </Button>
                </div>
            )}
        </div>
    );
}
