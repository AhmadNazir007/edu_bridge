"use client";

import * as React from "react";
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
} from "lucide-react";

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
        { title: "My Bookings", icon: History, url: "#" },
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

export function AppSidebar() {
    const { perspective } = usePerspective();
    const items = navItems[perspective];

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
                        {perspective.toUpperCase()} VIEW
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="px-3">
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild tooltip={item.title} className="rounded-md px-3 py-2 transition-all hover:bg-accent hover:text-accent-foreground">
                                        <a href={item.url} className="flex items-center gap-3">
                                            <item.icon className="h-4 w-4" />
                                            <span className="font-medium">{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t p-4">
                <div className="flex items-center gap-3 px-2">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                        JD
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold">John Doe</span>
                        <span className="text-xs text-muted-foreground capitalize">{perspective}</span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
