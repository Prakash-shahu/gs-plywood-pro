"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
    FileCheck,
    FlaskConical,
    ShieldCheck,
    Scale,
    Download,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
    { title: "ISO 9001:2015", issuer: "Quality Management System", date: "2023", status: "Active" },
    { title: "NS Certified", issuer: "Nepal Bureau of Standards & Metrology", date: "2022", status: "Active" },
    { title: "Eco-Labeling", issuer: "Sustainable Wood Council", date: "2024", status: "Pending" },
];

const testingStandards = [
    {
        title: "Bonding Strength",
        desc: "Every batch is tested for glue shear strength to ensure zero delamination.",
        icon: FlaskConical
    },
    {
        title: "Moisture Content",
        desc: "Kiln-dried veneers are checked for optimal moisture levels before assembly.",
        icon: Scale
    },
    {
        title: "Termite Treatment",
        desc: "Chemically treated with non-toxic preservatives for lifetime protection.",
        icon: ShieldCheck
    },
];

export default function QualityPage() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge className="bg-accent text-primary-foreground mb-4">Quality Assurance</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold mb-6">Built to Last. Built to Perfection.</h1>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                        At GS Plywood, quality is not a department; it&apos;s a culture. We follow international standards to deliver unmatched durability.
                    </p>
                </div>
            </section>

            {/* Lab Testing Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-4">Rigorous Testing Standards</h2>
                        <div className="w-24 h-1 bg-accent mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testingStandards.map((std, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="p-8 bg-muted/30 rounded-2xl border border-gray-100 hover:border-accent/30 transition-all text-center"
                            >
                                <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                                    <std.icon className="h-8 w-8 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold font-montserrat text-primary mb-4">{std.title}</h3>
                                <p className="text-muted-foreground">{std.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications Section */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-montserrat font-extrabold text-primary mb-6 text-balance">
                                Our Dedication to Global Manufacturing Standards
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-inter">
                                We are proud to hold certifications that validate our processes and product safety. These documents represent our commitment to transparency and industrial excellence.
                            </p>
                            <div className="space-y-4">
                                {certifications.map((cert, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-200">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                                <FileCheck className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-primary">{cert.title}</h4>
                                                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                                            </div>
                                        </div>
                                        <Badge variant={cert.status === "Active" ? "outline" : "secondary"}>
                                            {cert.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 bg-primary rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-10 rounded-full translate-x-10 -translate-y-10" />
                            <h3 className="text-2xl font-montserrat font-extrabold mb-6">Technical Compliance</h3>
                            <p className="text-white/70 mb-8 leading-relaxed">
                                Download our technical data sheets and official quality certifications for your reference and documentation.
                            </p>
                            <div className="grid grid-cols-1 gap-4">
                                <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-bold h-14" disabled>
                                    <Download className="mr-2 h-5 w-5" /> Download ISO Certificate (Placeholder)
                                </Button>
                                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 h-14" disabled>
                                    <Download className="mr-2 h-5 w-5" /> Download Product Data Sheets
                                </Button>
                            </div>
                            <div className="mt-8 flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10 italic text-sm text-white/50">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                Digital copies of certificates will be available soon. Please contact us for physical copies.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
