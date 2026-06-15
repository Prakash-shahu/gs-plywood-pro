"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Building2,
    Home,
    Hotel,
    Globe2,
    Truck,
    CheckCircle,
    Briefcase
} from "lucide-react";

const sectors = [
    { name: "Residential", icon: Home, count: "500+" },
    { name: "Commercial", icon: Building2, count: "120+" },
    { name: "Hospitality", icon: Hotel, count: "45+" },
    { name: "Government", icon: Briefcase, count: "30+" },
];

const projects = [
    { title: "Sunsari Luxury Apartments", location: "Sunsari", type: "Residential", year: "2023" },
    { title: "Biratnagar IT Park", location: "Biratnagar", type: "Commercial", year: "2024" },
    { title: "Kathmandu Grand Hotel", location: "Kathmandu", type: "Hospitality", year: "2022" },
    { title: "Industrial Warehouse Complex", location: "Sunsari", type: "Industrial", year: "2023" },
];

export default function ProjectsClientsPage() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-muted py-24 text-primary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge className="bg-accent text-primary-foreground mb-4">Our Presence</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold mb-6 italic underline decoration-accent/20 decoration-8 underline-offset-8">Projects & Partnerships</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter">
                        Supplying premium plywood to Nepal&apos;s most iconic buildings and infra projects.
                    </p>
                </div>
            </section>

            {/* Stats Counter / Sectors */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-montserrat font-bold text-center mb-16 text-primary uppercase tracking-widest">Industries We Serve</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {sectors.map((sector, idx) => (
                            <div key={idx} className="text-center group">
                                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                                    <sector.icon className="h-8 w-8 text-primary group-hover:text-white" />
                                </div>
                                <div className="text-3xl font-bold font-montserrat text-primary">{sector.count}</div>
                                <div className="text-sm text-muted-foreground uppercase">{sector.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects Grid */}
            <section className="py-24 bg-muted/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <div>
                            <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-2">Selected Projects</h2>
                            <p className="text-muted-foreground">Showcasing the versatility of our products in real-world scenarios.</p>
                        </div>
                        <Badge variant="outline" className="text-accent border-accent">Nepal Wide Network</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {projects.map((proj, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all">
                                    <CardContent className="p-6">
                                        <Badge className="bg-primary/10 text-primary hover:bg-primary/10 mb-4">{proj.type}</Badge>
                                        <h3 className="text-lg font-bold text-primary mb-2 min-h-[56px]">{proj.title}</h3>
                                        <div className="flex justify-between items-center text-sm text-muted-foreground mt-4 pt-4 border-t">
                                            <div className="flex items-center">
                                                <Globe2 className="h-3 w-3 mr-1" /> {proj.location}
                                            </div>
                                            <div className="font-bold text-accent">{proj.year}</div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dealer Network */}
            <section className="py-24 bg-primary text-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-5xl font-montserrat font-extrabold mb-6 italic">Extensive Supply Network</h2>
                            <p className="text-lg text-white/70 mb-10 leading-relaxed font-inter">
                                Our products reach the remotest parts of Nepal and across borders through our dedicated network of over 100+ dealers and export channels.
                            </p>
                            <ul className="space-y-4">
                                {["100+ Authorized Dealers", "Pan-Nepal Logistics Support", "Export Partners in SAARC Regions", "Institutional Direct Supply"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="h-5 w-5 text-accent" />
                                        <span className="font-bold">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="aspect-square bg-accent/20 rounded-full flex items-center justify-center p-12 border border-accent/20">
                                <div className="text-center">
                                    <Truck className="h-24 w-24 text-accent mx-auto mb-6" />
                                    <h3 className="text-2xl font-bold mb-4 font-montserrat italic">Expanding Horizons</h3>
                                    <p className="text-white/60">We are actively seeking new distributors and export partners globaly.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
