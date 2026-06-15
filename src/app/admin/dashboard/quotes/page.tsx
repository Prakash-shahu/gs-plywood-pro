"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Building2,
    Search,
    Filter,
    Mail,
    MoreHorizontal
} from "lucide-react";
import { Input } from "@/components/ui/input";

const allQuotes = [
    { id: "QR-1001", customer: "Rajesh Kumar", company: "Interior Decors", email: "rajesh@example.com", phone: "+977 9801234567", category: "Marine Plywood", qty: "50 Sheets", status: "New", date: "2026-06-15" },
    { id: "QR-1002", customer: "Himalaya Interiors", company: "Himalaya Group", email: "info@himalaya.com", phone: "+977 9860001112", category: "Flush Doors", qty: "20 Units", status: "Pending", date: "2026-06-15" },
    { id: "QR-1003", customer: "Anil Shrestha", company: "-", email: "anil@shrestha.com", phone: "+977 9841234567", category: "Commercial", qty: "10 Sheets", status: "Contacted", date: "2026-06-14" },
];

export default function AdminQuotesPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-montserrat font-extrabold text-primary italic">Quote Requests</h1>
                    <p className="text-muted-foreground">Manage and respond to bulk order inquiries.</p>
                </div>
                <Button className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold">Export CSV</Button>
            </div>

            <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-6 border-b flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by name, company, or ID..." className="pl-10 h-10 border-muted rounded-xl focus-visible:ring-accent" />
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <Button variant="outline" className="flex-1 md:flex-none font-bold h-10">
                            <Filter className="h-4 w-4 mr-2" /> Filter
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-muted/50 text-[10px] uppercase tracking-widest text-muted-foreground font-extrabold">
                                    <th className="px-6 py-4">Request ID</th>
                                    <th className="px-6 py-4">Customer Info</th>
                                    <th className="px-6 py-4">Product & Qty</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {allQuotes.map((quote) => (
                                    <tr key={quote.id} className="hover:bg-muted/10 transition-colors">
                                        <td className="px-6 py-6 font-bold text-primary">{quote.id}</td>
                                        <td className="px-6 py-6">
                                            <div className="font-bold text-sm text-primary mb-1">{quote.customer}</div>
                                            <div className="flex flex-col gap-1">
                                                <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Building2 className="h-3 w-3" /> {quote.company}
                                                </div>
                                                <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Mail className="h-3 w-3" /> {quote.email}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <Badge variant="secondary" className="mb-1">{quote.category}</Badge>
                                            <div className="text-xs font-bold text-muted-foreground">{quote.qty}</div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <Badge className={
                                                quote.status === "New" ? "bg-accent" :
                                                    quote.status === "Pending" ? "bg-blue-500" : "bg-green-500"
                                            }>
                                                {quote.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-6">
                                            <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-white rounded-full">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
