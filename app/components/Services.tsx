"use client";
import { motion } from "framer-motion";
import { PartyPopper, Cake, BookOpen, Baby } from "lucide-react";

export default function Services() {
    const services = [
        { title: "Wedding Planning", icon: <BookOpen className="w-8 h-8 text-emerald-800" />, desc: "Complete wedding planning and coordination services for your perfect day" },
        { title: "Birthday Decoration", icon: <Cake className="w-8 h-8 text-emerald-800" />, desc: "Creates lifelong memories.Creative and fun birthday party decorations for all ages" },
        { title: "Corporate Events", icon: <PartyPopper className="w-8 h-8 text-emerald-800" />, desc: "Professional corporate event planning and management" },
        { title: "Baby Shower", icon: <Baby className="w-8 h-8 text-emerald-800" />, desc: "Beautiful and elegant baby shower celebrations designed with love" },
    ];

    return (
        <section id="services" className="section bg-stone-100 rounded-3xl my-12">
            <h2 className="heading">Our Services</h2>
            <p className="subtext">From weddings to corporate events, we provide comprehensive event planning and decoration services</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-6xl mx-auto">
                {services.map((s, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        key={i}
                        className="p-8 bg-white rounded-2xl shadow-sm border border-stone-100 premium-hover flex flex-col items-center text-center group"
                    >
                        <div className="bg-emerald-50 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                            {s.icon}
                        </div>
                        <h3 className="text-xl font-serif text-emerald-950 mb-3">{s.title}</h3>
                        <p className="text-stone-500 font-light text-sm">{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}