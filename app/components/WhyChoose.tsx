"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function WhyChoose() {
    const data = [
        { title: "Personalized Planning", desc: "Every couple is unique, and so is every wedding we design. From grand celebrations to intimate gatherings, we tailor everything to your vision." },
        { title: "Creative Decor & Styling", desc: "Our team specializes in transforming venues into magical spaces with innovative, elegant, and Instagram-worthy designs." },
        { title: "End-to-End Management", desc: "From pre-wedding functions to the big day, we manage everything — venue selection, hospitality, entertainment, and coordination." },
        { title: "Proven Experience", desc: "With years of experience in weddings and events, we've earned the trust of countless brides and grooms who wanted nothing but perfection." },
    ];

    return (
        <section className="section bg-white max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="heading text-emerald-900">Why Choose Us</h2>
                <p className="subtext mb-12">
                    We bring years of expertise and passion to make your special day absolutely perfect
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mt-10">
                {data.map((item, i) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        key={i}
                        className="p-8 border border-stone-100 shadow-sm rounded-2xl flex gap-6 items-start premium-hover bg-stone-50/50"
                    >
                        <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-1" />
                        <div>
                            <h3 className="font-serif font-semibold text-xl text-stone-800">{item.title}</h3>
                            <p className="text-stone-500 mt-2 font-light leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}