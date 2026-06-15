"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Users,
    ClipboardList,
    MessageSquare,
    TrendingUp,
    ArrowRight,
    Package,
    Image as ImageIcon,
    Settings
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats = [
    { label: "Total Quotes", value: "24", icon: ClipboardList, color: "bg-blue-500" },
    { label: "Inquiries", value: "12", icon: MessageSquare, color: "bg-accent" },
    { label: "Active Products", value: "8", icon: Package, color: "bg-primary" },
    { label: "Site Visitors", value: "1.2k", icon: Users, color: "bg-green-500" },
];

const recentQuotes = [
    { id: "QR-1001", customer: "Rajesh Kumar", category: "Marine Plywood", status: "New", date: "2 hours ago" },
    { id: "QR-1002", customer: "Himalaya Interiors", category: "Flush Doors", status: "Pending", date: "5 hours ago" },
    { id: "QR-1003", customer: "Anil Shrestha", category: "Commercial", status: "Contacted", date: "Yesterday" },
];

export default function AdminDashboardPage() {
    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-montserrat font-extrabold text-primary mb-2 italic">Dashboard Overview</h1>
                <p className="text-muted-foreground">Welcome back, manager. Here&apos;s what&apos;s happening with GS Plywood today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all">
                            <div className={`h-1 w-full ${stat.color}`} />
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-xl bg-muted group-hover:bg-muted/80 transition-colors`}>
                                        <stat.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">Realtime</Badge>
                                </div>
                                <div className="text-3xl font-extrabold text-primary font-montserrat">{stat.value}</div>
                                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">{stat.label}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Quotes */}
                <Card className="lg:col-span-2 border-none shadow-xl rounded-3xl overflow-hidden">
                    <CardHeader className="bg-white border-b px-8 py-6 flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-montserrat font-bold flex items-center gap-2 italic">
                            <ClipboardList className="h-5 w-5 text-accent" /> Recent Quote Requests
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="font-bold text-accent" asChild>
                            <Link href="/admin/dashboard/quotes">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-muted/50 text-[10px] uppercase tracking-widest text-muted-foreground font-extrabold">
                                        <th className="px-8 py-4">ID</th>
                                        <th className="px-8 py-4">Customer</th>
                                        <th className="px-8 py-4">Category</th>
                                        <th className="px-8 py-4">Status</th>
                                        <th className="px-8 py-4">Received</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {recentQuotes.map((quote) => (
                                        <tr key={quote.id} className="hover:bg-muted/20 transition-colors">
                                            <td className="px-8 py-5 text-sm font-bold text-primary">{quote.id}</td>
                                            <td className="px-8 py-5 text-sm font-semibold">{quote.customer}</td>
                                            <td className="px-8 py-5 text-sm">
                                                <Badge variant="outline" className="border-primary/20 text-primary">{quote.category}</Badge>
                                            </td>
                                            <td className="px-8 py-5 text-sm">
                                                <Badge className={
                                                    quote.status === "New" ? "bg-accent" :
                                                        quote.status === "Pending" ? "bg-blue-500" : "bg-green-500"
                                                }>
                                                    {quote.status}
                                                </Badge>
                                            </td>
                                            <td className="px-8 py-5 text-xs text-muted-foreground font-medium">{quote.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <Card className="border-none bg-primary text-white shadow-xl rounded-3xl overflow-hidden p-8 relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-12 -translate-y-12" />
                        <h3 className="text-xl font-montserrat font-bold mb-6 italic">Quick Actions</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold justify-start" asChild>
                                <Link href="/admin/dashboard/products/add"><Package className="h-4 w-4 mr-2" /> Add New Product</Link>
                            </Button>
                            <Button className="w-full bg-white/10 text-white hover:bg-white/20 font-bold justify-start border-white/10" asChild>
                                <Link href="/admin/dashboard/gallery/upload"><ImageIcon className="h-4 w-4 mr-2" /> Upload to Gallery</Link>
                            </Button>
                            <Button className="w-full bg-accent text-white hover:bg-accent/90 font-bold justify-start" asChild>
                                <Link href="/admin/dashboard/settings"><Settings className="h-4 w-4 mr-2" /> Site Settings</Link>
                            </Button>
                        </div>
                    </Card>

                    <Card className="border-none bg-white shadow-xl rounded-3xl p-8">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-green-100 rounded-xl">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                            <h4 className="font-montserrat font-bold text-primary italic">Live Traffic</h4>
                        </div>
                        <p className="text-xs text-muted-foreground mb-6">Realtime website traffic monitoring is active. Currently <strong>5</strong> active sessions.</p>
                        <div className="h-24 w-full bg-muted rounded-xl flex items-end p-2 gap-1">
                            {[40, 20, 60, 30, 80, 50, 90, 40].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    className="flex-1 bg-accent/40 rounded-sm"
                                />
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
