"use client";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="section bg-stone-50 text-center py-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="heading text-emerald-950">About Sajja Weddings</h2>

                <p className="mt-8 text-stone-600 text-xl font-light leading-relaxed max-w-3xl mx-auto">
                    With over 14 years in the wedding and event industry, Sajja Weddings has built a reputation for crafting stress-free and unforgettable celebrations. From grand royal weddings to intimate gatherings, we specialize in blending tradition with modern elegance.
                </p>

                <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 mt-20">
                    <div className="flex flex-col items-center">
                        <span className="text-5xl md:text-7xl font-serif text-emerald-900 mb-2">14+</span>
                        <span className="text-sm uppercase tracking-widest text-stone-500 font-semibold">Years Experience</span>
                    </div>
                    <div className="w-16 h-px bg-stone-300 md:hidden"></div>
                    <div className="hidden md:block w-px h-16 bg-stone-300"></div>

                    <div className="flex flex-col items-center">
                        <span className="text-5xl md:text-7xl font-serif text-emerald-900 mb-2">1200+</span>
                        <span className="text-sm uppercase tracking-widest text-stone-500 font-semibold">Events Managed</span>
                    </div>
                    <div className="w-16 h-px bg-stone-300 md:hidden"></div>
                    <div className="hidden md:block w-px h-16 bg-stone-300"></div>

                    <div className="flex flex-col items-center">
                        <span className="text-5xl md:text-7xl font-serif text-emerald-900 mb-2">500+</span>
                        <span className="text-sm uppercase tracking-widest text-stone-500 font-semibold">Happy Clients</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}