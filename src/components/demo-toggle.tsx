"use client";

import { usePerspective } from "@/context/perspective-context";
import { Button } from "@/components/ui/button";
import {
    User,
    UserCog,
    ShieldCheck,
    Settings2
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DemoToggle() {
    const { perspective, setPerspective } = usePerspective();

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button size="icon" className="h-12 w-12 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95">
                        <Settings2 className="h-6 w-6" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Demo Perspective</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setPerspective("student")} className={perspective === "student" ? "bg-accent" : ""}>
                        <User className="mr-2 h-4 w-4" />
                        <span>Student Perspective</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setPerspective("consultant")} className={perspective === "consultant" ? "bg-accent" : ""}>
                        <UserCog className="mr-2 h-4 w-4" />
                        <span>Consultant Perspective</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setPerspective("admin")} className={perspective === "admin" ? "bg-accent" : ""}>
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        <span>Admin Perspective</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
