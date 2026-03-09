"use client";

import { motion } from "framer-motion";

const skills = [
    "React.js", "Next.js", "Node.js", "TypeScript", "Express",
    "Supabase", "PostgreSQL", "Tailwind CSS", "Git"
];

export default function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black mb-8">
                            About <span className="text-accent-purple underline decoration-accent-emerald/30">Me.</span>
                        </h2>

                        <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                            <p>
                                I'm <span className="text-white font-medium">Sugashini S</span>, a final-year Computer Science and Engineering
                                student with a deep passion for crafting high-performance, responsive, and
                                user-centric web applications.
                            </p>
                            <p>
                                My journey in tech began with a curiosity about how the web works, which quickly
                                evolved into a focus on frontend development. I enjoy building things that
                                live on the internet, whether that's websites, applications, or anything in between.
                            </p>
                            <p>
                                Currently, I am expanding my skills in the full-stack realm while maintaining
                                a strong grip on visual design and user experience.
                            </p>
                        </div>

                        <div className="mt-10">
                            <h3 className="text-xl font-bold font-syne mb-6 text-white">Technical Toolkit</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium hover:border-accent-emerald/50 hover:bg-accent-emerald/5 transition-all duration-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass-card p-10 relative overflow-hidden group"
                    >
                        {/* Design accents */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-purple/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-emerald/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />

                        <div className="relative z-10 space-y-10">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">
                                    CGPA: 8.31 · B.E. CSE
                                </p>
                            </div>

                            <div>
                                <p className="text-accent-purple uppercase tracking-[0.2em] text-xs font-bold mb-2">Open For Roles</p>
                                <p className="text-2xl font-bold font-syne text-white">Frontend Developer</p>
                                <p className="text-gray-500 text-sm mt-1">Available from mid 2026</p>
                            </div>

                            <div>
                                <p className="text-gray-400 uppercase tracking-[0.2em] text-xs font-bold mb-2">Graduation</p>
                                <p className="text-xl font-bold font-syne text-white">Expected 2026</p>
                                <p className="text-gray-500 text-sm mt-1">Bachelor of Engineering (CSE)</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
