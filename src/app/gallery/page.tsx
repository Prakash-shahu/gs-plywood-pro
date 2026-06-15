"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Maximize2 } from "lucide-react";

const galleryItems = [
    { id: 1, category: "Products", title: "Commercial Plywood Stack", image: "/images/commercial.png" },
    { id: 2, category: "Factory", title: "Manufacturing Floor", image: "/images/hero-bg.png" },
    { id: 3, category: "Products", title: "Marine Grade Sheets", image: "/images/marine.png" },
    { id: 4, category: "Machinery", title: "Heavy Duty Press", image: "/images/hero-bg.png" },
    { id: 5, category: "Office", title: "Design Center", image: "/images/about-factory.png" },
    { id: 6, category: "Products", title: "Flush Door Finish", image: "/images/flush-door.png" },
    { id: 7, category: "Machinery", title: "Precision Cutter", image: "/images/block-board.png" },
];

const categories = ["All", "Products", "Factory", "Machinery", "Office"];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = React.useState("All");
    const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

    const filteredItems = galleryItems.filter(
        (item) => activeCategory === "All" || item.category === activeCategory
    );

    return (
        <div className="pt-24 pb-24 min-h-screen bg-muted/20">
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge className="mb-4">Visual Tour</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold text-primary mb-6">Our Industrial Gallery</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Take a closer look at our facilities, products, and manufacturing precision.
                    </p>
                </div>
            </section>

            {/* Filter Tabs */}
            <section className="mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 max-w-fit mx-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeCategory === cat
                                    ? "bg-primary text-white shadow-md"
                                    : "text-muted-foreground hover:bg-muted"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative aspect-square rounded-2xl overflow-hidden shadow-md bg-white"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                                    <div className="mb-4 p-3 bg-white/20 backdrop-blur-md rounded-full text-white cursor-pointer hover:bg-accent transition-colors"
                                        onClick={() => setSelectedImage(item.image)}>
                                        <Maximize2 className="h-6 w-6" />
                                    </div>
                                    <Badge className="bg-accent text-primary-foreground mb-2">{item.category}</Badge>
                                    <h3 className="text-white font-montserrat font-bold text-lg">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </section>

            {/* Lightbox Dialog (Simplified using state) */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="relative max-w-5xl w-full h-auto max-h-[80vh] rounded-xl overflow-hidden"
                        >
                            <Image
                                src={selectedImage}
                                alt="Selected"
                                width={1200}
                                height={800}
                                className="object-contain w-full h-full"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
