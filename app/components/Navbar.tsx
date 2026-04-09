"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top Bar (Always Emerald, No Transparency) */}
            <div className="fixed top-0 w-full z-50 mt-0 bg-emerald-900/90 backdrop-blur-sm border-b border-emerald-800/50 text-white text-sm px-6 py-2 flex justify-between">
                <div>📞 9028181046 | ✉ sajjaweddings@gmail.com</div>
                <div className="text-emerald-200">Pune, Maharashtra</div>
            </div>

            {/* Navbar */}
            <nav
                className={`fixed w-full z-40 flex justify-between items-center px-6 py-4 transition-all duration-300 ${scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-md top-[40px]"
                    : "bg-transparent top-[40px]"
                    }`}
            >
                {/* Logo */}
                <h1
                    className={`text-xl font-bold transition ${scrolled ? "text-black" : "text-white"
                        }`}
                >
                    Sajja Weddings
                </h1>

                {/* Links */}
                <div className="space-x-6">
                    <Link
                        href="#home"
                        className={`transition ${scrolled
                            ? "text-black hover:text-emerald-700"
                            : "text-white hover:text-emerald-300"
                            }`}
                    >
                        Home
                    </Link>

                    <Link
                        href="#gallery"
                        className={`transition ${scrolled
                            ? "text-black hover:text-emerald-700"
                            : "text-white hover:text-emerald-300"
                            }`}
                    >
                        Gallery
                    </Link>

                    <Link
                        href="#services"
                        className={`transition ${scrolled
                            ? "text-black hover:text-emerald-700"
                            : "text-white hover:text-emerald-300"
                            }`}
                    >
                        Services
                    </Link>

                    <Link
                        href="#about"
                        className={`transition ${scrolled
                            ? "text-black hover:text-emerald-700"
                            : "text-white hover:text-emerald-300"
                            }`}
                    >
                        About
                    </Link>

                    <Link
                        href="#contact"
                        className={`transition ${scrolled
                            ? "text-black hover:text-emerald-700"
                            : "text-white hover:text-emerald-300"
                            }`}
                    >
                        Contact
                    </Link>
                </div>
            </nav>
        </>
    );
}