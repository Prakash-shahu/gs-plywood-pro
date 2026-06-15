"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Manufacturing", href: "/manufacturing" },
    { name: "Gallery", href: "/gallery" },
    { name: "Quality", href: "/quality" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const pathname = usePathname();

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-md py-2"
                    : "bg-transparent py-4"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex flex-col">
                            <span className={cn(
                                "font-montserrat font-bold text-xl md:text-2xl leading-none transition-colors",
                                isScrolled ? "text-primary" : "text-white"
                            )}>
                                GS PLYWOOD
                            </span>
                            <span className={cn(
                                "text-[10px] md:text-[12px] font-semibold tracking-[0.2em] transition-colors",
                                isScrolled ? "text-accent" : "text-accent/90"
                            )}>
                                INDUSTRIES PVT. LTD.
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-accent",
                                    pathname === item.href
                                        ? "text-accent"
                                        : isScrolled
                                            ? "text-foreground"
                                            : "text-white/90"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Button
                            className={cn(
                                "ml-4 transition-all",
                                isScrolled ? "bg-primary hover:bg-primary/90" : "bg-accent hover:bg-accent/90 text-primary-foreground"
                            )}
                            asChild
                        >
                            <Link href="/get-quote">Get Quote</Link>
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={cn(
                                "p-2 rounded-md transition-colors",
                                isScrolled ? "text-foreground" : "text-white"
                            )}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "block px-3 py-4 text-base font-medium rounded-md",
                                        pathname === item.href
                                            ? "text-accent bg-muted"
                                            : "text-foreground hover:bg-muted"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 px-3">
                                <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground" asChild>
                                    <Link href="/get-quote" onClick={() => setIsOpen(false)}>
                                        Get Quote
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
