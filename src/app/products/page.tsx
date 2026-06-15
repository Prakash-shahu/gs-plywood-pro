"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Info } from "lucide-react";
import Link from "next/link";

const productCategories = [
    {
        id: "commercial",
        name: "Commercial Plywood",
        description: "Multi-purpose plywood designed for durability and versatility in all general construction and woodwork.",
        image: "/images/commercial.png",
        features: ["Termite Resistant", "Standard Core", "Moisture Balanced", "High Density"],
        specs: {
            thickness: "6mm, 9mm, 12mm, 16mm, 19mm",
            sizes: "8'x4', 7'x4', 6'x4'",
            glue: "MR Grade (Moisture Resistant)",
        }
    },
    {
        id: "marine",
        name: "Marine Plywood",
        description: "Premium grade plywood engineered for maximum water resistance. Ideal for boat building and luxury kitchens.",
        image: "/images/marine.png",
        features: ["BWP Grade", "Zero Core Gap", "Boiling Water Proof", "Enhanced Strength"],
        specs: {
            thickness: "6mm, 12mm, 19mm",
            sizes: "8'x4', 7'x4'",
            glue: "Phenolic Resin (WBP)",
        }
    },
    {
        id: "flush-doors",
        name: "Flush Doors",
        description: "Solid core flush doors provide security, sound insulation, and a smooth surface for painting or veneering.",
        image: "/images/flush-door.png",
        features: ["Solid Pine Core", "Wrap Free", "Termite Treated", "Durable Surface"],
        specs: {
            thickness: "30mm, 35mm, 40mm",
            sizes: "Standard and Custom sizes",
            glue: "BWP Grade Resin",
        }
    },
    {
        id: "block-boards",
        name: "Block Boards",
        description: "Engineered with a solid wood core and veneer faces, perfect for long horizontal surfaces like shelves.",
        image: "/images/block-board.png",
        features: ["High Load Bearing", "Screw Holding capacity", "Uniform Thickness", "Laminated Edges"],
        specs: {
            thickness: "19mm, 25mm",
            sizes: "8'x4', 7'x4'",
            glue: "MR & BWP Grades available",
        }
    }
];

export default function ProductsPage() {
    return (
        <div className="pt-24 pb-24">
            <section className="bg-muted py-20 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge className="bg-primary mb-4">Our Catalog</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold text-primary mb-6">Plywood Solutions for Every Need</h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        From basic construction to high-end marine applications, GS Plywood offers the most reliable industrial-grade materials.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Tabs defaultValue="commercial" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto bg-muted p-1 mb-16 rounded-xl">
                        {productCategories.map((cat) => (
                            <TabsTrigger
                                key={cat.id}
                                value={cat.id}
                                className="py-4 text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                            >
                                {cat.name}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {productCategories.map((cat) => (
                        <TabsContent key={cat.id} value={cat.id} className="focus-visible:outline-none">
                            <div className="flex flex-col lg:flex-row gap-12 items-start">
                                <div className="lg:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
                                    >
                                        <Image
                                            src={cat.image}
                                            alt={cat.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </motion.div>
                                </div>
                                <div className="lg:w-1/2 space-y-8">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-4">{cat.name}</h2>
                                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                            {cat.description}
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                            {cat.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                                                    <span className="font-semibold text-gray-700">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <Card className="bg-muted/50 border-none">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-lg flex items-center gap-2">
                                                    <Info className="h-5 w-5 text-accent" />
                                                    Technical Specifications
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <ul className="space-y-3">
                                                    <li className="flex justify-between border-b pb-2 text-sm">
                                                        <span className="text-muted-foreground">Available Thickness:</span>
                                                        <span className="font-bold">{cat.specs.thickness}</span>
                                                    </li>
                                                    <li className="flex justify-between border-b pb-2 text-sm">
                                                        <span className="text-muted-foreground">Standard Sizes:</span>
                                                        <span className="font-bold">{cat.specs.sizes}</span>
                                                    </li>
                                                    <li className="flex justify-between pb-2 text-sm">
                                                        <span className="text-muted-foreground">Glue/Resin Type:</span>
                                                        <span className="font-bold">{cat.specs.glue}</span>
                                                    </li>
                                                </ul>
                                            </CardContent>
                                        </Card>

                                        <div className="pt-8 flex gap-4">
                                            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold px-8 shadow-lg" asChild>
                                                <Link href="/get-quote">Request Bulk Quote</Link>
                                            </Button>
                                            <Button size="lg" variant="outline" className="font-bold px-8" asChild>
                                                <Link href="/contact">Inquiry Now</Link>
                                            </Button>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </section>

            {/* Applications Section */}
            <section className="py-24 bg-primary text-white mt-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-montserrat font-bold mb-12">Applications of Our Products</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {["Kitchen Cabinets", "Boats & Yachts", "Luxury Furniture", "Office Shelving", "Doors & Windows", "Exhibition Stalls", "Flooring Base", "Wall Paneling"].map((app, i) => (
                            <div key={i} className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-accent hover:border-accent transition-all group">
                                <div className="text-sm font-bold uppercase tracking-widest">{app}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
