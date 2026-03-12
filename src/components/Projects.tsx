"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "TN Clinic Booker",
        description: "Telemedicine appointment system for government hospitals.",
        tech: ["Next.js", "Supabase", "PostgreSQL", "Tailwind"],
        live: "https://telemed-rose.vercel.app/",
        github: "https://github.com/Sugashinii/telemed",
    },
    {
        title: "Sugar Cosmetics",
        description: "Full-stack e-commerce with product catalog, cart, and admin dashboard.",
        tech: ["React", "Node.js", "Express", "TypeScript", "Tailwind"],
        live: "https://sugar-cosmetics-amyw.vercel.app/",
        github: "https://github.com/Sugashinii/ecommerce-backend",
    },
    {
        title: "Cloud Drop",
        description: "Drag-and-drop file sharing application for quick transfers.",
        tech: ["React", "TypeScript", "Vite"],
        live: "https://cloud-drop-puce.vercel.app/",
        github: "https://github.com/Sugashinii/cloud-drop",
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-syne mb-4 text-white">Selected Works.</h2>
                    <p className="text-gray-400 max-w-lg mx-auto">A snapshot of my favorite engineering challenges.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.a
                            key={index}
                            href={project.live || project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-card group hover:border-accent-emerald/40 transition-all duration-500 flex flex-col overflow-hidden"
                        >
                            <div className="p-8 flex-grow">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-accent-emerald/10 transition-colors">
                                        <ExternalLink size={24} className="text-gray-400 group-hover:text-accent-emerald" />
                                    </div>
                                    <div className="flex gap-4">
                                        {project.github && (
                                            <div className="text-gray-400 hover:text-white transition-colors">
                                                <Github size={20} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold font-syne text-white mb-3 group-hover:text-accent-emerald transition-colors">{project.title}</h3>
                                <p className="text-gray-400 mb-6 line-clamp-2">{project.description}</p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-[10px] uppercase font-bold text-gray-400 border border-white/10 px-2 py-1 rounded">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex justify-center mt-16"
                >
                    <Link
                        href="/projects"
                        className="group px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all duration-300"
                    >
                        View All Projects
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-accent-emerald" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
