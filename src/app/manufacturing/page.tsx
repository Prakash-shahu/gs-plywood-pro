"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
    Trees,
    Layers,
    Wind,
    Hammer,
    Scissors,
    SearchCheck,
    Truck,
    ShieldAlert,
    HardHat,
    ThermometerSun
} from "lucide-react";

const workflowSteps = [
    { name: "Raw Timber", icon: Trees, desc: "Sourcing premium logs from sustainable forests." },
    { name: "Veneer Prep", icon: Layers, desc: "Peeling logs into thin, uniform wood layers." },
    { name: "Drying", icon: Wind, desc: "Moisture control to prevent future warping." },
    { name: "Core Assembly", icon: Hammer, desc: "Precision layering of veneers with adhesive." },
    { name: "Hot Pressing", icon: ThermometerSun, desc: "High pressure bonding at optimal heat." },
    { name: "Cutting", icon: Scissors, desc: "Trimming sheets to standard industrial sizes." },
    { name: "Sanding", icon: Wind, desc: "Smoothing surfaces for a premium finish." },
    { name: "Quality Insp.", icon: SearchCheck, desc: "Final check for bonding and surface flaws." },
    { name: "Packaging", icon: Layers, desc: "Securing products for safe transportation." },
    { name: "Dispatch", icon: Truck, desc: "Logistics to distributors and export partners." },
];

export default function ManufacturingPage() {
    return (
        <div className="pt-24 min-h-screen">
            {/* Hero Section */}
            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <Badge className="bg-accent text-primary-foreground mb-4">Industrial Excellence</Badge>
                            <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold mb-6 leading-tight">
                                Precision Manufacturing <br />At Every Step
                            </h1>
                            <p className="text-xl text-white/70 font-inter mb-8">
                                Our factory in Aurabani, Sunsari is equipped with state-of-the-art machinery to ensure that every sheet of GS Plywood meets global industrial standards.
                            </p>
                            <div className="flex gap-8">
                                <div className="flex flex-col">
                                    <span className="text-accent text-3xl font-bold font-montserrat tracking-tight">ISO</span>
                                    <span className="text-white/50 text-xs uppercase tracking-widest">Certified Standards</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-accent text-3xl font-bold font-montserrat tracking-tight">HEAVY</span>
                                    <span className="text-white/50 text-xs uppercase tracking-widest">Duty Machinery</span>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
                        >
                            <Image
                                src="/images/machinery.png"
                                alt="Machinery"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Workflow Visualization */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-4">Our Manufacturing Workflow</h2>
                        <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            We follow a rigorous 10-step process to ensure structural integrity and surface perfection.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connection Line */}
                        <div className="hidden lg:block absolute top-[60px] left-8 right-8 h-0.5 bg-gray-100 -z-10" />

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-16 gap-x-8">
                            {workflowSteps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    viewport={{ once: true }}
                                    className="flex flex-col items-center text-center group"
                                >
                                    <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:bg-accent group-hover:shadow-[0_0_20px_rgba(200,155,60,0.4)] transition-all duration-300">
                                        <step.icon className="h-10 w-10 text-primary group-hover:text-white transition-colors" />
                                        <div className="absolute top-[-10px] right-[-10px] h-8 w-8 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                                            {idx + 1}
                                        </div>
                                    </div>
                                    <h4 className="font-montserrat font-bold text-primary mb-2">{step.name}</h4>
                                    <p className="text-sm text-muted-foreground px-2">{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Safety & Environment */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <Badge variant="outline" className="border-accent text-accent mb-4">Workplace Safety</Badge>
                            <h2 className="text-3xl md:text-4xl font-montserrat font-extrabold text-primary mb-6 text-balance">
                                Prioritizing Safety & Sustainability in Production
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                Our manufacturing unit adheres to international health and safety protocols. From mandatory PPE for all workers to advanced fire suppression systems, we ensure a safe working environment.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex gap-4 items-start">
                                    <ShieldAlert className="h-6 w-6 text-accent shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-primary">PPE Compliance</h4>
                                        <p className="text-sm text-muted-foreground">Mandatory safety gear for all floor staff.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <HardHat className="h-6 w-6 text-accent shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-primary">Training Programs</h4>
                                        <p className="text-sm text-muted-foreground">Regular safety workshops and drill exercises.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="p-8 bg-white rounded-3xl shadow-2xl relative">
                                <h3 className="text-2xl font-montserrat font-extrabold text-primary mb-6">Production Capacity</h3>
                                <div className="space-y-8">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-bold text-sm uppercase">Plywood Units (Daily)</span>
                                            <span className="text-accent font-bold">85%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "85%" }}
                                                className="h-full bg-accent"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-bold text-sm uppercase">Flush Doors (Weekly)</span>
                                            <span className="text-accent font-bold">70%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "70%" }}
                                                className="h-full bg-primary"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground italic pt-4">
                                        *Percentages represent optimized production relative to maximum factory capacity.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
