"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
    const reviews = [
        { name: "- Priya & Rahul Sharma", review: "Sajja Weddings made our dream wedding come true! Every detail was perfect, from the beautiful décor to the seamless coordination. Our guests are still talking about how magical everything looked." },
        { name: "- Harsh Nanda", review: "Sajja Weddings has a great track record of successful event execution and as a recent business connect I can definitely vouch for their services and will be strongly recommending the same to my clients as well." },
        { name: "- Vikram & Anjali", review: "We had a destination wedding in Goa and Sajja Weddings handled everything flawlessly. From coordinating with local vendors to creating the perfect ambiance, they were amazing throughout" },
        { name: "- Neha Patel", review: "I hired them for my baby shower and they exceeded all expectations. The decoration was absolutely stunning and the team was so professional and creative. Highly recommended!." },
        { name: "- Kavya Singh", review: "They planned my surprise anniversary party and it was beyond perfect! The team understood exactly what I wanted and delivered even more than I imagined. Truly magical experience." },
    ];

    return (
        <section className="section bg-stone-100 rounded-3xl my-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="heading text-emerald-950">What Our Clients Says</h2>
                <p className="subtext">
                    Words from our cherished clients who trusted us with their most important days.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
                {reviews.map((r, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2, duration: 0.5 }}
                        key={i}
                        className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100 premium-hover relative mt-6"
                    >
                        <div className="absolute -top-6 left-10 bg-emerald-900 w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                            <Quote className="w-5 h-5 text-stone-50 fill-stone-50" />
                        </div>
                        <div className="flex gap-1 mt-2 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                            ))}
                        </div>
                        <p className="text-stone-600 italic font-light leading-relaxed mb-8">
                            "{r.review}"
                        </p>
                        <h4 className="font-serif text-lg font-semibold text-emerald-900 tracking-wide">— {r.name}</h4>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}