"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
    Phone,
    Mail,
    MapPin,
    SendHorizontal,
    MessageSquare,
    Facebook,
    Instagram,
    Linkedin
} from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen">
            <section className="bg-primary py-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge className="bg-accent text-primary-foreground mb-4 uppercase">Get In Touch</Badge>
                    <h1 className="text-4xl md:text-5xl font-montserrat font-extrabold mb-6 italic">How Can We Help You?</h1>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto font-inter leading-relaxed">
                        Whether you are a distributor, architect, or individual buyer, our team is ready to provide you with the best plywood solutions.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-white relative z-10 -mt-12 rounded-t-[50px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Contact Info Cards */}
                        <div className="lg:col-span-1 space-y-6">
                            <Card className="border-none bg-muted/30 shadow-sm hover:shadow-md transition-all">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                                        <MapPin className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary font-montserrat mb-1">Our Factory</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            Gadhi Rural Municipality Ward No. 2, Aurabani, Sunsari, Nepal
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none bg-muted/30 shadow-sm hover:shadow-md transition-all">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                                        <Phone className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary font-montserrat mb-1">Call Us</h3>
                                        <div className="text-sm text-muted-foreground flex flex-col">
                                            <a href="tel:+9779804321931" className="hover:text-accent">+977 980-4321931</a>
                                            <a href="tel:+9779862324130" className="hover:text-accent">+977 986-2324130</a>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none bg-muted/30 shadow-sm hover:shadow-md transition-all">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                                        <Mail className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-primary font-montserrat mb-1">Email</h3>
                                        <p className="text-sm text-muted-foreground italic">
                                            [Company Email Required]
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="p-8 bg-primary rounded-3xl text-white">
                                <h3 className="text-xl font-bold font-montserrat mb-6 italic">Business Hours</h3>
                                <ul className="space-y-4 text-sm opacity-80">
                                    <li className="flex justify-between border-b border-white/10 pb-2">
                                        <span>Sunday - Friday</span>
                                        <span>9:00 AM - 6:00 PM</span>
                                    </li>
                                    <li className="flex justify-between border-b border-white/10 pb-2">
                                        <span>Saturday</span>
                                        <span className="text-accent underline">Closed</span>
                                    </li>
                                </ul>
                                <div className="mt-8 flex gap-4">
                                    <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"><Facebook className="h-5 w-5" /></a>
                                    <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"><Instagram className="h-5 w-5" /></a>
                                    <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"><Linkedin className="h-5 w-5" /></a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="p-8 md:p-12 bg-white rounded-3xl shadow-2xl border border-gray-100">
                                <h2 className="text-3xl font-montserrat font-extrabold text-primary mb-2 flex items-center gap-3">
                                    <MessageSquare className="h-8 w-8 text-accent" /> Send us a Message
                                </h2>
                                <p className="text-muted-foreground mb-10">We&apos;ll get back to you within 24 business hours.</p>

                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold uppercase tracking-widest text-primary">Full Name</label>
                                            <Input placeholder="John Doe" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold uppercase tracking-widest text-primary">Phone Number</label>
                                            <Input placeholder="+977 980..." className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-widest text-primary">Email Address</label>
                                        <Input placeholder="example@mail.com" type="email" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-widest text-primary">Subject</label>
                                        <Input placeholder="Inquiry about Marine Plywood" className="h-14 bg-muted/30 border-none focus-visible:ring-accent" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-widest text-primary">Message</label>
                                        <textarea
                                            className="w-full min-h-[150px] p-4 rounded-xl bg-muted/30 border-none focus:ring-accent outline-none ring-1 ring-transparent focus:ring-2 transition-all"
                                            placeholder="Write your message here..."
                                        ></textarea>
                                    </div>
                                    <Button className="w-full h-14 bg-accent hover:bg-accent/90 text-primary-foreground font-extrabold text-lg shadow-lg">
                                        <SendHorizontal className="mr-2 h-6 w-6" /> Send Message
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[500px] w-full bg-muted relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                {/* Embedded Google Map Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                    <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md border border-accent/20">
                        <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                        <h3 className="text-xl font-bold font-montserrat text-primary mb-2 italic">Visit Our Factory</h3>
                        <p className="text-muted-foreground mb-6 text-sm">
                            Aurabani, Gadhi-2, Sunsari, Nepal. Located in the prime industrial hub of Eastern Nepal.
                        </p>
                        <Button variant="outline" className="border-accent text-accent font-bold px-8 h-12" disabled>
                            [Google Maps Link Required]
                        </Button>
                    </div>
                </div>
                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/blueprint.png')]" />
            </section>
        </div>
    );
}
