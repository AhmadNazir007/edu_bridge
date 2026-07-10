"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { usePerspective } from "@/context/perspective-context";
import {
    Search,
    LayoutDashboard,
    User,
    History,
    Settings,
    PlusCircle,
    FileText,
    Users,
    CheckCircle,
    Home,
    MessageSquare,
    LogIn,
    LogOut,
    UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
} from "@/components/ui/sidebar";

const navItems = {
    student: [
        { title: "Home", icon: Home, url: "/" },
        { title: "Search Consultants", icon: Search, url: "/student/search" },
        { title: "My Bookings", icon: History, url: "/student/bookings" },
        { title: "Messages", icon: MessageSquare, url: "#" },
        { title: "Profile", icon: User, url: "#" },
    ],
    consultant: [
        { title: "Dashboard", icon: LayoutDashboard, url: "/consultant/dashboard" },
        { title: "Create Service", icon: PlusCircle, url: "#" },
        { title: "My Services", icon: FileText, url: "#" },
        { title: "Earnings", icon: History, url: "#" },
        { title: "Settings", icon: Settings, url: "#" },
    ],
    admin: [
        { title: "Admin Dashboard", icon: LayoutDashboard, url: "/admin/dashboard" },
        { title: "Pending Approvals", icon: CheckCircle, url: "#" },
        { title: "Consultant Directory", icon: Users, url: "#" },
        { title: "Platform Settings", icon: Settings, url: "#" },
    ],
};

type AuthUser = {
    id: string;
    email: string;
    name: string;
    avatar?: string | null;
    role: string;
};

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("") || "U";
}

export function AppSidebar() {
    const { perspective } = usePerspective();
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = React.useState<AuthUser | null>(null);
    const [isAuthLoading, setIsAuthLoading] = React.useState(true);
    const [isLoggingOut, setIsLoggingOut] = React.useState(false);
    const rolePerspective = user?.role === "ADMIN"
        ? "admin"
        : user?.role === "CONSULTANT"
            ? "consultant"
            : "student";
    const activePerspective = user ? rolePerspective : perspective;
    const items = navItems[activePerspective];

    React.useEffect(() => {
        let isMounted = true;

        const fetchCurrentUser = async () => {
            try {
                const res = await fetch("/api/auth/me", { cache: "no-store" });
                const data = await res.json();

                if (isMounted) {
                    setUser(res.ok ? data.user : null);
                }
            } catch {
                if (isMounted) {
                    setUser(null);
                }
            } finally {
                if (isMounted) {
                    setIsAuthLoading(false);
                }
            }
        };

        fetchCurrentUser();

        return () => {
            isMounted = false;
        };
    }, [pathname]);

    const handleLogout = async () => {
        setIsLoggingOut(true);

        try {
            await fetch("/api/auth/logout", { method: "POST" });
            setUser(null);
            router.push("/");
            router.refresh();
        } finally {
            setIsLoggingOut(false);
        }
    };

    return (
        <Sidebar variant="sidebar" collapsible="none">
            <SidebarHeader className="border-b px-6 py-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Home className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">edu_bridge</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {activePerspective.toUpperCase()} VIEW
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="px-3">
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild tooltip={item.title} className="rounded-md px-3 py-2 transition-all hover:bg-accent hover:text-accent-foreground">
                                        <Link href={item.url} className="flex items-center gap-3">
                                            <item.icon className="h-4 w-4" />
                                            <span className="font-medium">{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t p-4">
                {isAuthLoading ? (
                    <div className="space-y-3 px-2 py-1">
                        <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                        <div className="h-8 w-full animate-pulse rounded-md bg-muted" />
                    </div>
                ) : user ? (
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3 px-2">
                            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                {getInitials(user.name)}
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                                <span className="truncate text-sm font-semibold">{user.name}</span>
                                <span className="truncate text-xs text-muted-foreground">{user.role.toLowerCase()}</span>
                            </div>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="w-full justify-start"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                        >
                            <LogOut className="h-4 w-4" />
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-2">
                        <Button asChild size="sm" className="w-full justify-start">
                            <Link href="/student/login">
                                <LogIn className="h-4 w-4" />
                                Login
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="w-full justify-start">
                            <Link href="/student/register">
                                <UserPlus className="h-4 w-4" />
                                Sign Up
                            </Link>
                        </Button>
                    </div>
                )}
            </SidebarFooter>
        </Sidebar>
    );
}
