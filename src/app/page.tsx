"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Globe,
  Settings,
  Users,
  Award,
  Factory,
  ShieldCheck,
  Zap
} from "lucide-react";

const stats = [
  { label: "Years of Excellence", value: "15+", icon: Award },
  { label: "Products Manufactured", value: "50+", icon: Settings },
  { label: "Projects Completed", value: "200+", icon: Factory },
  { label: "Satisfied Clients", value: "1000+", icon: Users },
];

const categories = [
  {
    title: "Commercial Plywood",
    description: "Versatile and durable plywood for general construction and furniture.",
    image: "/images/commercial.png",
    link: "/products#commercial",
  },
  {
    title: "Marine Plywood",
    description: "Premium water-resistant plywood for specialized maritime and exterior applications.",
    image: "/images/marine.png",
    link: "/products#marine",
  },
];

const features = [
  {
    title: "Unmatched Durability",
    description: "Our plywood is engineered to withstand extreme conditions and heavy use.",
    icon: ShieldCheck,
  },
  {
    title: "Eco-Friendly Process",
    description: "Sustainable sourcing and energy-efficient manufacturing standards.",
    icon: Globe,
  },
  {
    title: "Precision Engineering",
    description: "Advanced machinery ensures consistent thickness and flawless finish.",
    icon: Zap,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt="GS Plywood Manufacturing Facility"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-4 bg-accent text-primary-foreground hover:bg-accent px-4 py-1.5 text-sm font-semibold tracking-wider uppercase">
              Leading Plywood Manufacturer in Nepal
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-montserrat font-extrabold mb-6 leading-tight">
              Building the Future with <br />
              <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">Strength & Precision</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-inter">
              Experience industrial-grade quality with GS Plywood Industries. We provide premium wood solutions for architects, builders, and furniture makers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground px-8 h-12 text-base font-bold shadow-lg" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 px-8 h-12 text-base font-bold backdrop-blur-sm" asChild>
                <Link href="/products">View Products</Link>
              </Button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative z-20 -mt-16 mx-4 rounded-xl shadow-xl border border-gray-100 max-w-6xl lg:mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 px-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex p-3 bg-accent/10 rounded-lg mb-4 group-hover:bg-accent/20 transition-colors">
                <stat.icon className="h-6 w-6 text-accent" />
              </div>
              <div className="text-3xl md:text-4xl font-montserrat font-extrabold text-primary mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-montserrat font-extrabold text-primary mb-4">Our Specialty Products</h2>
            <div className="w-20 h-1.5 bg-accent mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Crafted with precision using the latest manufacturing technologies to ensure lasting durability and aesthetic appeal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg h-[400px]"
              >
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h3 className="text-2xl font-montserrat font-extrabold mb-3">{cat.title}</h3>
                  <p className="text-white/80 mb-6 max-w-sm">{cat.description}</p>
                  <Button variant="link" className="text-accent p-0 h-auto font-bold group-hover:translate-x-2 transition-transform" asChild>
                    <Link href={cat.link} className="flex items-center">
                      Explore Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-montserrat font-extrabold text-primary mb-6">Why GS Plywood?</h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                With over a decade of experience, GS Plywood Industries has set the benchmark for quality in Nepal&apos;s wood industry. We combine traditional expertise with modern manufacturing methods.
              </p>
              <div className="space-y-6">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-accent/10">
                    <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-montserrat font-bold text-lg text-primary">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for an action/process image */}
                <Image
                  src="/images/hero-bg.png"
                  alt="Process"
                  width={600}
                  height={450}
                  className="object-cover h-[450px]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 h-full w-full border-4 border-accent rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 transform origin-right" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-montserrat font-extrabold text-white mb-8">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Request a personalized quotation today for bulk orders or specialized plywood requirements.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground px-12 h-14 text-lg font-extrabold rounded-full shadow-2xl hover:scale-105 transition-all" asChild>
            <Link href="/get-quote">Request a Quotation Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
