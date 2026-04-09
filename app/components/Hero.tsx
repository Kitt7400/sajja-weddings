"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative h-screen flex flex-col justify-center items-center text-stone-50 text-center bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url('/images/wedd.jpg')" }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-stone-900/40"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10 px-4"
            >
                <h1 className="text-5xl md:text-7xl font-serif tracking-tight drop-shadow-md">
                    Design | Decor | Celebrate
                </h1>

                <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl font-light tracking-wide text-stone-200">
                    We create magical weddings with stunning décor and flawless execution. Let us craft your perfect day.
                </p>

                {/* Correct Button + Link */}
                <Link href="#contact" className="inline-block mt-10">
                    <motion.span
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-emerald-900/90 backdrop-blur-sm border border-emerald-800/50 text-stone-50 px-8 py-4 rounded-full text-lg tracking-wide hover:bg-emerald-800 transition-colors shadow-xl inline-block"
                    >
                        Book an Appointment
                    </motion.span>
                </Link>
            </motion.div>
        </section>
    );
}