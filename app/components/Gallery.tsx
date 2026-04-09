"use client";
import { motion } from "framer-motion";

export default function Gallery() {
    const images = ["/images/wedd.jpg", "/images/g2.jpg", "/images/event.jpg", "/images/g3.jpg", "/images/bday.jpg", "/images/part1.jpg", "/images/party.jpg"];

    return (
        <section id="gallery" className="section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="heading">Our Beautiful Work</h2>
                <p className="subtext">
                    Discover the magic we create. Every detail crafted with precision and love.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {images.map((img, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        key={i}
                        className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5] group"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={img}
                            alt={`Gallery image ${i + 1}`}
                            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-emerald-900/0 group-hover:bg-emerald-900/20 transition-colors duration-500" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}