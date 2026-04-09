"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "Why should I hire a wedding planner?",
            answer: "A professional wedding planner brings expertise, experience, and stress-free coordination to your special day. We handle all the details so you can focus on enjoying your wedding. Our team ensures everything runs smoothly, from vendor coordination to timeline management, giving you peace of mind and a perfect celebration."
        },
        {
            question: "Do you work with specific budgets?",
            answer: "Yes, we work with a wide range of budgets. We tailor our services to meet your financial needs while maintaining quality and style. Whether you have a modest budget or a lavish one, we create beautiful weddings that reflect your vision."
        },
        {
            question: "How far in advance should we book you?",
            answer: "We recommend booking us at least 6-12 months in advance for weddings, especially during peak seasons.However, we can accommodate shorter timelines for smaller events.The earlier you book, the better we can secure your preferred vendors and dates."
        },
        {
            question: "Will I still have control over my wedding if I hire you?",
            answer: "Absolutely! You remain in complete control of your wedding vision. We work as your partners, providing expert guidance and suggestions while respecting your preferences. We present options and recommendations, but all final decisions are yours."
        }
    ];

    return (
        <section className="section bg-stone-50 py-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="heading text-emerald-950">Frequently Asked Questions</h2>
                <p className="subtext mt-4">
                    Everything you need to know about our services.
                </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            key={index}
                            className={`bg-white rounded-2xl shadow-sm border ${isOpen ? 'border-emerald-600/30' : 'border-stone-100'} overflow-hidden transition-colors duration-300`}
                        >
                            <button
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                                className="w-full text-left px-8 py-6 flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-inset"
                            >
                                <span className={`font-serif text-lg font-semibold tracking-wide transition-colors duration-300 ${isOpen ? 'text-emerald-900' : 'text-stone-800'}`}>
                                    {faq.question}
                                </span>
                                <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className={`flex-shrink-0 ml-4 rounded-full p-1 bg-stone-50 ${isOpen ? 'text-emerald-700' : 'text-stone-400'}`}
                                >
                                    <ChevronDown className="w-5 h-5" />
                                </motion.div>
                            </button>
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-8 pb-6 text-stone-600 font-light leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}