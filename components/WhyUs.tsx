"use client";

import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, Users, Search, CheckCircle2 } from "lucide-react";

const features = [
    {
        title: "Australia-focused academic expertise",
        desc: "Deep understanding of the Australian higher education system, grading standards, and institutional requirements.",
        icon: <Search className="w-6 h-6" />,
    },
    {
        title: "Experienced consultants and researchers",
        desc: "Our team includes active researchers and seasoned academics with decades of collective experience in Australian universities.",
        icon: <Users className="w-6 h-6" />,
    },
    {
        title: "Transparent process and clear outcomes",
        desc: "No hidden agendas. We provide clear milestone-based guidance and maintain constant communication throughout our engagement.",
        icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
        title: "Ethical, plagiarism-free academic support",
        desc: "We prioritize academic integrity. Our mentoring helps you learn and improve, ensuring all work remains authentically yours.",
        icon: <ShieldCheck className="w-6 h-6" />,
    },
];

const WhyUs = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-primary/5 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
                    {/* Background Decorative Element */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-primary font-bold tracking-widest uppercase text-sm inline-block px-4 py-1 bg-white rounded-full shadow-sm mb-4"
                            >
                                The Compass Advantage
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-black text-gray-900 leading-tight"
                            >
                                Why Choose <span className="text-primary">Academic Compass?</span>
                            </motion.h2>
                            <div className="h-1.5 w-24 bg-secondary mx-auto mt-6 rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-6 group"
                                >
                                    <div className="flex-shrink-0">
                                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                                            {feature.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed font-medium">
                                            {feature.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="mt-20 p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-white border-opacity-40 flex flex-col md:flex-row items-center justify-between gap-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
                                    <GraduationCap className="w-6 h-6" />
                                </div>
                                <p className="text-gray-700 font-bold max-w-sm">
                                    Start your academic journey with clarity and confidence.
                                </p>
                            </div>
                            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary text-white font-bold px-10 py-4 rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 whitespace-nowrap">
                                Book a consultation today
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
