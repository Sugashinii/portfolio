"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen pt-28 pb-20 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-accent-purple/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-accent-emerald/10 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center text-left">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-emerald/30 bg-accent-emerald/5 text-accent-emerald text-sm font-medium mb-8 animate-float"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-emerald"></span>
                            </span>
                            Open to work ✦
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-[clamp(2.5rem,6vw,5rem)] font-black font-syne mb-6 tracking-tight leading-[1] whitespace-nowrap"
                        >
                            Sugashini S<span className="text-accent-emerald">.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-xl md:text-2xl font-medium text-white/90 mb-6 max-w-2xl"
                        >
                            "Turning messy ideas into <span className="text-white">polished web apps.</span>"
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-lg text-gray-400 mb-10 max-w-xl"
                        >
                            Final-year CSE student & frontend developer focused on building modern,
                            performant, and visually stunning digital experiences.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center gap-4"
                        >
                            <a
                                href="#projects"
                                className="w-full sm:w-auto group px-8 py-4 bg-white text-background rounded-full font-bold flex items-center justify-center gap-2 hover:bg-accent-emerald hover:text-white transition-all duration-300"
                            >
                                View Projects
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="/Sugashini-S-Resume.pdf"
                                download="Sugashini-S-Resume.pdf"
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all duration-300"
                            >
                                Download CV
                                <Download size={20} />
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative group">
                            {/* Glow background */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-accent-purple to-accent-emerald rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

                            <div className="relative w-[280px] h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                                <Image
                                    src="/profile.jpg"
                                    alt="Sugashini S"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
