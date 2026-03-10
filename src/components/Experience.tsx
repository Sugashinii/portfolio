"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
    {
        role: "Node.js Developer Intern",
        company: "Indux Technology",
        location: "Remote",
        period: "Feb 2026 – Present",
        description: "Building scalable REST APIs, backend logic using Node.js and Express.",
        tech: ["Node.js", "Express", "REST APIs"],
    },
    {
        role: "Web Developer Intern",
        company: "Heleyone Technologies",
        location: "Tirunelveli",
        period: "May 2025 – Nov 2025",
        description: "Worked on web development projects using modern frontend technologies. Contributed to building responsive and user-friendly web interfaces.",
        tech: ["React.js", "JavaScript", "Tailwind CSS"],
    },
    {
        role: "Full Stack Training",
        company: "Digisailor",
        location: "Tirunelveli",
        period: "Oct 2024 – May 2025",
        description: "Intensive training in modern web technologies, focusing on MERN stack.",
        tech: ["React", "Node.js", "Git"],
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-syne mb-4 text-white">Journey So Far.</h2>
                    <p className="text-gray-400 max-w-lg mx-auto">Practical experiences and continuous learning.</p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto pl-8 md:pl-0">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />
                    <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-white/10 md:hidden" />

                    <div className="space-y-16">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-[-26px] md:left-1/2 md:-translate-x-1/2 top-0 z-20">
                                    <div className="w-4 h-4 rounded-full bg-accent-emerald border-4 border-background" />
                                </div>

                                {/* Content Side */}
                                <div className="md:w-1/2 md:px-12">
                                    <div className="glass-card p-8 hover:border-accent-purple/50 transition-all duration-300">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                                            <h3 className="text-xl font-bold font-syne text-white">{exp.role}</h3>
                                            <span className="text-xs font-bold text-accent-emerald bg-accent-emerald/10 px-2 py-1 rounded">
                                                {exp.period}
                                            </span>
                                        </div>

                                        <div className="space-y-2 mb-6 text-sm text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <Briefcase size={14} className="text-accent-purple" />
                                                <span className="font-medium text-white/70">{exp.company}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} className="text-gray-500" />
                                                <span>{exp.location}</span>
                                            </div>
                                        </div>

                                        <p className="text-gray-400 mb-6 leading-relaxed">
                                            {exp.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {exp.tech.map((t) => (
                                                <span key={t} className="text-[11px] uppercase tracking-wider font-bold text-accent-purple/80 border border-accent-purple/20 px-2 py-1 rounded-md">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Empty Side (Desktop) */}
                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
