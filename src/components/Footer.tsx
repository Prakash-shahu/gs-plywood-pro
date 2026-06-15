import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ArrowRight } from "lucide-react";

const footerLinks = {
    company: [
        { name: "About Us", href: "/about" },
        { name: "Manufacturing", href: "/manufacturing" },
        { name: "Quality & Certifications", href: "/quality" },
        { name: "Gallery", href: "/gallery" },
    ],
    products: [
        { name: "Commercial Plywood", href: "/products#commercial" },
        { name: "Marine Plywood", href: "/products#marine" },
        { name: "Block Boards", href: "/products#block-boards" },
        { name: "Flush Doors", href: "/products#flush-doors" },
    ],
    legal: [
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms & Conditions", href: "/terms" },
        { name: "Sitemap", href: "/sitemap" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-montserrat font-bold text-2xl">GS PLYWOOD</h3>
                            <p className="text-[10px] tracking-[0.2em] text-accent font-semibold">INDUSTRIES PVT. LTD.</p>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                            Leading manufacturer of premium plywood solutions in Nepal. Excellence in quality, durability, and innovation since our inception.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-montserrat font-bold text-lg mb-6 flex items-center">
                            Quick Links
                            <span className="ml-2 w-8 h-[2px] bg-accent inline-block"></span>
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm flex items-center">
                                        <ArrowRight className="h-3 w-3 mr-2 text-accent" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="font-montserrat font-bold text-lg mb-6 flex items-center">
                            Our Products
                            <span className="ml-2 w-8 h-[2px] bg-accent inline-block"></span>
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.products.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm flex items-center">
                                        <ArrowRight className="h-3 w-3 mr-2 text-accent" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-montserrat font-bold text-lg mb-6 flex items-center">
                            Contact Us
                            <span className="ml-2 w-8 h-[2px] bg-accent inline-block"></span>
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 text-accent mr-3 shrink-0" />
                                <span className="text-sm text-white/70 leading-relaxed">
                                    Gadhi Rural Municipality-2, Aurabani, Sunsari, Nepal
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-5 w-5 text-accent mr-3 shrink-0" />
                                <div className="flex flex-col text-sm text-white/70">
                                    <Link href="tel:+9779804321931" className="hover:text-accent">+977 980-4321931</Link>
                                    <Link href="tel:+9779862324130" className="hover:text-accent">+977 986-2324130</Link>
                                </div>
                            </li>
                            <li className="flex items-center">
                                <Mail className="h-5 w-5 text-accent mr-3 shrink-0" />
                                <Link href="mailto:info@gsplywood.com.np" className="text-sm text-white/70 hover:text-accent">
                                    info@gsplywood.com.np
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 space-y-4 md:space-y-0">
                    <p>© {new Date().getFullYear()} GS Plywood Industries Pvt. Ltd. All rights reserved.</p>
                    <div className="flex space-x-6">
                        {footerLinks.legal.map((link) => (
                            <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
