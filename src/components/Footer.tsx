"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-20 border-t border-white/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold font-syne text-white mb-6">Suga<span className="text-accent-emerald">.</span></h2>
                        <p className="text-gray-400 max-w-sm mb-8">
                            "Building digital experiences with passion, purpose, and precision."
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Github, href: "https://github.com/Sugashinii" },
                                { icon: Linkedin, href: "https://linkedin.com/in/suga-shini" },
                                { icon: Mail, href: "mailto:sugashini.dev@gmail.com" },
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            {["Home", "About", "Experience", "Projects"].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="hover:text-accent-emerald transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Get in Touch</h4>
                        <p className="text-sm text-gray-400 mb-2">sugashini.dev@gmail.com</p>
                        <p className="text-sm text-accent-emerald font-medium">Available for freelance & full-time.</p>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 uppercase tracking-widest font-bold">
                    <p>© {currentYear} Sugashini S. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        Built with <Heart size={12} className="text-red-500 fill-red-500" /> & Next.js
                    </p>
                </div>
            </div>
        </footer>
    );
}
