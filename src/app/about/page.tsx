"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Shield, Users, Trophy } from "lucide-react";

const values = [
    {
        title: "Quality First",
        description: "We never compromise on the quality of our plywood. Every sheet undergoes rigorous testing.",
        icon: Shield,
    },
    {
        title: "Customer Centric",
        description: "Building long-term relationships with our distributors and partners is our priority.",
        icon: Users,
    },
    {
        title: "Innovation",
        description: "Continuously investing in new technology to improve our manufacturing efficiency.",
        icon: Trophy,
    },
];

const timeline = [
    { year: "2010", event: "Establishment of GS Plywood Industries in Sunsari, Nepal." },
    { year: "2014", event: "Expansion of manufacturing unit and introduction of Marine Plywood." },
    { year: "2018", event: "Automated core assembly line implementation for superior finish." },
    { year: "2023", event: "Becoming a leading exporter of premium plywood solutions." },
];

export default function AboutPage() {
    return (
        <div className="pt-20">
            {/* Header Section */}
            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    {/* Pattern or texture placeholder */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] filter invert" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Badge className="mb-4 bg-accent text-primary-foreground uppercase tracking-widest px-4">Our Legacy</Badge>
                        <h1 className="text-4xl md:text-6xl font-montserrat font-extrabold mb-6">About GS Plywood</h1>
                        <p className="text-xl text-white/70 max-w-3xl mx-auto font-inter">
                            Dedicated to manufacturing excellence and sustainable wood solutions since 2010.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-6">Our Story</h2>
                            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    GS Plywood Industries Pvt. Ltd. was founded with a vision to revolutionize the plywood manufacturing industry in Nepal. Located in the heart of Sunsari, we started as a small unit with a big dream: to provide world-class plywood that builders can rely on.
                                </p>
                                <p>
                                    Over the years, we have grown into one of the most respected names in the region. Our commitment to using the finest raw timber and advanced technology has allowed us to produce plywood that is not only strong but also beautiful and eco-friendly.
                                </p>
                                <p>
                                    Today, our factory in Aurabani stands as a testament to our industrial growth, employing hundreds of skilled workers and serving a vast network of distributors across the country and abroad.
                                </p>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/about-factory.png"
                                    alt="GS Plywood Factory"
                                    width={600}
                                    height={400}
                                    className="object-cover h-[400px] w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <Card className="border-none shadow-xl bg-primary text-white p-8">
                            <CardContent className="p-0">
                                <div className="h-14 w-14 bg-accent rounded-xl flex items-center justify-center mb-6">
                                    <Target className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-montserrat font-bold mb-4">Our Mission</h3>
                                <p className="text-white/70 text-lg leading-relaxed">
                                    To manufacture and deliver high-performance wood products that exceed international standards while practicing sustainable and ethically responsible sourcing.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-xl bg-white p-8">
                            <CardContent className="p-0">
                                <div className="h-14 w-14 bg-accent rounded-xl flex items-center justify-center mb-6">
                                    <Eye className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-montserrat font-bold text-primary mb-4">Our Vision</h3>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    To be the global leader in innovative plywood solutions, recognized for our quality, integrity, and contribution to the architectural landscape of Nepal.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-4">Our Core Values</h2>
                        <div className="w-20 h-1 bg-accent mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, idx) => (
                            <div key={idx} className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all group">
                                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent transition-colors">
                                    <value.icon className="h-8 w-8 text-primary group-hover:text-white" />
                                </div>
                                <h4 className="text-xl font-bold mb-4 font-montserrat">{value.title}</h4>
                                <p className="text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 bg-primary text-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-montserrat font-bold text-center mb-20">Our Journey Through Time</h2>
                    <div className="relative border-l-2 border-accent/30 ml-4 md:ml-0 md:flex md:border-l-0 md:border-t-2 md:justify-between">
                        {timeline.map((item, idx) => (
                            <div key={idx} className="mb-12 md:mb-0 relative md:pt-8 md:px-4 flex-1">
                                {/* Dot */}
                                <div className="absolute left-[-9px] md:left-1/2 md:top-[-9px] h-4 w-4 bg-accent rounded-full shadow-[0_0_0_4px_rgba(200,155,60,0.2)]" />
                                <div className="text-accent font-extrabold text-xl mb-2 font-montserrat">{item.year}</div>
                                <p className="text-white/60 text-sm">{item.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
