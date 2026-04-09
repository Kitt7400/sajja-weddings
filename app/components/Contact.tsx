"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-24 px-4 bg-stone-50"
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-stone-100 p-8 md:p-14"
            >
                <h2 className="text-3xl md:text-5xl font-serif text-emerald-900 text-center mb-4">
                    Let's Bring Your Vision to Life
                </h2>
                <p className="text-center text-stone-500 font-light mb-10 max-w-xl mx-auto">
                    Let's discuss how we can bring your dream wedding to life. Fill out the details below and we will get back to you shortly.
                </p>

                <form className="space-y-6">
                    {/* Name + Contact */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-stone-700">
                                Name *
                            </label>
                            <input
                                type="text"
                                placeholder="Your full name"
                                className="w-full p-4 border border-stone-200 rounded-xl bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/50 focus:border-emerald-700 transition"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-stone-700">
                                Contact Number *
                            </label>
                            <input
                                type="tel"
                                placeholder="+91 9XXXXXXXXX"
                                className="w-full p-4 border border-stone-200 rounded-xl bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/50 focus:border-emerald-700 transition"
                            />
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-stone-700">
                            Location *
                        </label>
                        <input
                            type="text"
                            placeholder="City, State"
                            className="w-full p-4 border border-stone-200 rounded-xl bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/50 focus:border-emerald-700 transition"
                        />
                    </div>

                    {/* Event Details */}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-stone-700">
                            Tell us about your event
                        </label>
                        <textarea
                            rows={5}
                            placeholder="Wedding date, venue, guest count, any special requirements..."
                            className="w-full p-4 border border-stone-200 rounded-xl bg-stone-50 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/50 focus:border-emerald-700 transition resize-y"
                        />
                    </div>

                    {/* Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-emerald-900 text-stone-50 py-4 rounded-full text-lg tracking-wide hover:bg-emerald-800 transition-colors shadow-lg mt-4"
                    >
                        Book an Appointment
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
}