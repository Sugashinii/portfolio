"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import Link from "next/link";

const allProjects = [
    {
        name: "TN Clinic Booker",
        description: "Telemedicine appointment booking system for Tamil Nadu government hospitals and PHCs",
        tags: ["Next.js", "Supabase", "PostgreSQL", "Tailwind"],
        live: "https://telemed-ten.vercel.app",
        repo: "https://github.com/Sugashinii/telemed"
    },
    {
        name: "Cloud Drop",
        description: "Full-stack cloud file storage platform with real-time upload, file management, and admin dashboard",
        tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        live: "https://cloud-drop-puce.vercel.app",
        repo: "https://github.com/Sugashinii/cloud-drop"
    },
    {
        name: "Noctis",
        description: "Real-time analytics SaaS landing page — data that moves at machine speed",
        tags: ["Webflow"],
        live: "https://zesty-croquembouche-d63636.netlify.app",
        repo: null
    },
    {
        name: "Sugar Cosmetics",
        description: "E-commerce platform for cosmetics with product listings, cart, and checkout flow",
        tags: ["React", "Node.js", "Express", "TypeScript", "Tailwind"],
        live: null,
        repo: "https://github.com/Sugashinii/ecommerce-backend"
    },
    {
        name: "Medicare",
        description: "Healthcare platform for patient management and appointment scheduling",
        tags: ["React", "Vite", "Tailwind"],
        live: "https://medicare-yuwk.vercel.app",
        repo: "https://github.com/Sugashini-S/medicare"
    },
    {
        name: "Medicare Admin",
        description: "Admin dashboard for managing Medicare platform — patients, doctors, and appointments",
        tags: ["React", "Vite", "Tailwind"],
        live: "https://medicare-admin-iota.vercel.app",
        repo: "https://github.com/Sugashini-S/medicare-admin"
    }
];

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-[#060f1e] text-white py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                </motion.div>

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-black font-syne mb-4">All Projects.</h1>
                    <p className="text-gray-400 max-w-lg">A complete list of my engineering projects and experiments.</p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {allProjects.map((project, index) => (
                        <motion.a
                            key={index}
                            href={project.live || project.repo || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-card group hover:border-[#a855f7]/40 transition-all duration-500 flex flex-col overflow-hidden"
                        >
                            <div className="p-8 flex-grow">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-[#a855f7]/10 transition-colors">
                                        <ExternalLink size={24} className="text-gray-400 group-hover:text-[#a855f7]" />
                                    </div>
                                    <div className="flex gap-4">
                                        {project.repo && (
                                            <div className="text-gray-400 hover:text-white transition-colors">
                                                <Github size={20} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold font-syne text-white mb-3 group-hover:text-[#a855f7] transition-colors">
                                    {project.name}
                                </h3>
                                <p className="text-gray-400 mb-6 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[10px] uppercase font-bold text-gray-400 border border-white/10 px-2 py-1 rounded"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </main>
    );
}
