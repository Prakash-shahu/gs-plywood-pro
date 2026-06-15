"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Package,
    Image as ImageIcon,
    MessageSquare,
    ClipboardList,
    Settings,
    LogOut,
    Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import * as React from "react";

const sidebarItems = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Products", href: "/admin/dashboard/products", icon: Package },
    { name: "Gallery", href: "/admin/dashboard/gallery", icon: ImageIcon },
    { name: "Quote Requests", href: "/admin/dashboard/quotes", icon: ClipboardList },
    { name: "Contact Inquiries", href: "/admin/dashboard/contact", icon: MessageSquare },
    { name: "Settings", href: "/admin/dashboard/settings", icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

    return (
        <div className="min-h-screen bg-muted/20 flex flex-col pt-0">
            {/* Admin Navbar */}
            <header className="h-16 bg-white border-b flex items-center justify-between px-6 sticky top-0 z-40">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    <div className="flex flex-col">
                        <span className="font-montserrat font-bold text-primary leading-none">GS ADMIN</span>
                        <span className="text-[10px] text-accent font-bold tracking-widest uppercase">Console</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" className="text-muted-foreground hover:text-destructive group" asChild>
                        <Link href="/admin">
                            <LogOut className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform" /> Sign Out
                        </Link>
                    </Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className={cn(
                    "w-64 bg-white border-r flex flex-col transition-all duration-300 fixed lg:relative z-30 h-[calc(100vh-64px)]",
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-20"
                )}>
                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        {sidebarItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all",
                                    pathname === item.href
                                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                                        : "text-muted-foreground hover:bg-muted hover:text-primary"
                                )}
                            >
                                <item.icon className="h-5 w-5 shrink-0" />
                                <span className={cn("transition-opacity", !isSidebarOpen && "lg:opacity-0")}>{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                    <div className="p-4 border-t">
                        <div className="p-4 bg-muted/50 rounded-2xl">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Authenticated as</p>
                            <p className="text-xs font-bold text-primary truncate">admin@gsplywood.com</p>
                        </div>
                    </div>
                </aside>

                {/* content */}
                <main className="flex-1 overflow-y-auto p-6 md:p-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
