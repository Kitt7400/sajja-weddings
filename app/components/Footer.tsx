"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Camera, Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-emerald-950 text-stone-300 px-6 md:px-16 lg:px-24 py-20 mt-12 border-t-4 border-emerald-900">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16"
            >
                {/* Left */}
                <div className="flex flex-col">
                    <h2 className="text-3xl font-serif text-stone-50 mb-6 drop-shadow-sm">Sajja Weddings</h2>
                    <p className="text-emerald-50/80 font-light leading-relaxed mb-8 max-w-sm">
                        Creating magical celebrations and unforgettable memories for over 14 years.
                        Your dream event is our passion.
                    </p>

                    <div className="mt-auto flex items-center gap-2 text-stone-400 font-light text-sm">
                        Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> in Pune
                    </div>
                </div>

                {/* Middle */}
                <div className="md:pl-10">
                    <h3 className="font-serif text-xl text-stone-50 mb-8 border-b border-emerald-900/50 pb-4 inline-block tracking-wide">Quick Links</h3>
                    <ul className="space-y-4 font-light">
                        <li><Link href="#home" className="hover:text-stone-50 hover:translate-x-1 transition-all inline-block">Home</Link></li>
                        <li><Link href="#gallery" className="hover:text-stone-50 hover:translate-x-1 transition-all inline-block">Gallery</Link></li>
                        <li><Link href="#services" className="hover:text-stone-50 hover:translate-x-1 transition-all inline-block">Services</Link></li>
                        <li><Link href="#about" className="hover:text-stone-50 hover:translate-x-1 transition-all inline-block">About</Link></li>
                        <li><Link href="#contact" className="hover:text-stone-50 hover:translate-x-1 transition-all inline-block">Contact</Link></li>
                    </ul>
                </div>

                {/* Right */}
                <div>
                    <h3 className="font-serif text-xl text-stone-50 mb-8 border-b border-emerald-900/50 pb-4 inline-block tracking-wide">Contact Us</h3>

                    <div className="space-y-6 font-light text-sm">
                        <div className="flex items-start gap-4 group">
                            <Phone className="w-5 h-5 text-emerald-600 mt-1 group-hover:text-emerald-400 transition-colors shrink-0" />
                            <div>
                                <span className="block text-stone-50 font-medium mb-1">Call Us</span>
                                <span className="text-emerald-50/80">+91 9028181046 <br/> +91 9307001293</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 group">
                            <Mail className="w-5 h-5 text-emerald-600 mt-1 group-hover:text-emerald-400 transition-colors shrink-0" />
                            <div>
                                <span className="block text-stone-50 font-medium mb-1">Email Us</span>
                                <span className="text-emerald-50/80 hover:text-stone-50 transition-colors cursor-pointer">sajjaweddings@gmail.com</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 group">
                            <Camera className="w-5 h-5 text-emerald-600 mt-1 group-hover:text-emerald-400 transition-colors shrink-0" />
                            <div>
                                <span className="block text-stone-50 font-medium mb-1">Follow Us</span>
                                <span className="text-emerald-50/80 hover:text-stone-50 transition-colors cursor-pointer">@weddingplannersindia</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 group">
                            <MapPin className="w-5 h-5 text-emerald-600 mt-1 group-hover:text-emerald-400 transition-colors shrink-0" />
                            <div>
                                <span className="block text-stone-50 font-medium mb-1">Visit Us</span>
                                <span className="text-emerald-50/80">Pimple Saudagar, Pune,<br/> Maharashtra</span>
                            </div>
                        </div>
                    </div>
                </div>

            </motion.div>

            {/* Bottom Line */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="max-w-7xl mx-auto border-t border-emerald-900 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-emerald-50/60 font-light text-sm"
            >
                <div className="mb-4 md:mb-0">
                    © {new Date().getFullYear()} Sajja Weddings. All rights reserved.
                </div>
                <div>
                    Developed By <span className="text-stone-300 font-medium tracking-wide">Crazy Geeks</span>
                </div>
            </motion.div>
        </footer>
    );
}