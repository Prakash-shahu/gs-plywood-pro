"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ClipboardList,
    User,
    Building2,
    Phone,
    Mail,
    Package,
    Hash,
    FileText,
    CheckCircle,
    AlertCircle
} from "lucide-react";
import * as React from "react";

export default function GetQuotePage() {
    const [isSubmitted, setIsSubmitted] = React.useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate Supabase action
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="pt-24 min-h-screen flex items-center justify-center bg-muted/20 px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white p-12 rounded-3xl shadow-2xl text-center border-t-8 border-accent"
                >
                    <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-4 italic">Quote Request Received!</h2>
                    <p className="text-muted-foreground mb-8">
                        Thank you for your interest in GS Plywood. Our sales team will review your requirements and get back to you with a competitive quote within 24 hours.
                    </p>
                    <Button className="w-full bg-primary hover:bg-primary/90 h-12 font-bold" onClick={() => setIsSubmitted(false)}>
                        Back to Home
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-muted/20 pb-24">
            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <Badge className="bg-accent text-primary-foreground mb-4 uppercase font-bold tracking-widest">Pricing Inquiry</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold mb-6 italic">Request a Custom Quotation</h1>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto font-inter">
                        Fill out the form below with your detailed requirements, and we&apos;ll provide you with the best rates for your project.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
                <Card className="border-none shadow-2xl rounded-3xl overflow-hidden">
                    <CardHeader className="bg-white border-b p-8 md:p-12">
                        <div className="flex items-center gap-4 text-primary">
                            <div className="p-3 bg-accent/20 rounded-xl">
                                <ClipboardList className="h-8 w-8 text-accent" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl font-montserrat font-extrabold italic">Detailed Requirement Form</CardTitle>
                                <CardDescription>All fields marked with * are required for processed accurately.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 md:p-12 bg-white">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Personal/Company Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <User className="h-3 w-3" /> Full Name *
                                    </label>
                                    <Input required placeholder="E.g. Rajesh Kumar" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Building2 className="h-3 w-3" /> Company Name
                                    </label>
                                    <Input placeholder="E.g. Himalaya Interiors" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Phone className="h-3 w-3" /> Phone Number *
                                    </label>
                                    <Input required placeholder="+977 980..." className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Mail className="h-3 w-3" /> Email Address *
                                    </label>
                                    <Input required placeholder="name@email.com" type="email" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-100">
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Package className="h-3 w-3" /> Product Category *
                                    </label>
                                    <select className="flex h-14 w-full rounded-md border-none bg-muted/30 px-3 py-2 text-sm ring-offset-background focus:ring-accent focus:ring-2 outline-none transition-all">
                                        <option value="">Select Category</option>
                                        <option value="commercial">Commercial Plywood</option>
                                        <option value="marine">Marine Plywood</option>
                                        <option value="waterproof">Waterproof Plywood</option>
                                        <option value="flush-doors">Flush Doors</option>
                                        <option value="block-boards">Block Boards</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Hash className="h-3 w-3" /> Estimated Quantity *
                                    </label>
                                    <Input required placeholder="E.g. 50 Sheets" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                </div>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-gray-100">
                                <label className="text-xs font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                    <FileText className="h-3 w-3" /> Additional Requirements / Notes
                                </label>
                                <textarea
                                    className="w-full min-h-[150px] p-4 rounded-xl bg-muted/30 border-none focus:ring-accent outline-none ring-1 ring-transparent focus:ring-2 transition-all text-sm mb-6"
                                    placeholder="Specific thickness, sizes, or delivery timelines..."
                                ></textarea>
                            </div>

                            <div className="bg-muted p-6 rounded-2xl flex items-start gap-4 mb-8">
                                <div className="p-2 bg-white rounded-full">
                                    <AlertCircle className="h-5 w-5 text-primary" />
                                </div>
                                <p className="text-sm text-balance text-muted-foreground leading-relaxed">
                                    By submitting this form, you agree to our <a href="/terms" className="text-accent underline">Terms of Service</a>. We will never share your contact details with third parties.
                                </p>
                            </div>

                            <Button type="submit" className="w-full h-16 bg-accent hover:bg-accent/90 text-primary-foreground font-extrabold text-xl shadow-2xl">
                                Submit Quotation Request
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
