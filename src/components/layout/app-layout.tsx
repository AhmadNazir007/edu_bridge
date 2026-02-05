"use client";

import { PerspectiveProvider } from "@/context/perspective-context";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { DemoToggle } from "@/components/demo-toggle";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <PerspectiveProvider>
            <SidebarProvider defaultOpen={true}>
                <div className="flex h-screen w-full overflow-hidden bg-background">
                    <AppSidebar />
                    <main className="relative flex flex-1 flex-col overflow-y-auto">
                        <header className="flex h-16 items-center border-b px-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-30">
                            <SidebarTrigger className="mr-4" />
                            <div className="flex-1">
                                <nav className="text-sm font-medium text-muted-foreground">
                                    edu_bridge / {pathname === "/" ? "Home" : pathname.split("/").filter(Boolean).join(" / ")}
                                </nav>
                            </div>
                        </header>
                        <div className="p-6 md:p-10 flex-1">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={pathname}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="h-full"
                                >
                                    {children}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <DemoToggle />
                    </main>
                </div>
            </SidebarProvider>
        </PerspectiveProvider>
    );
}
