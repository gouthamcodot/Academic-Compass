"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Sparkles, UserCheck, BarChart2 } from "lucide-react";

const AboutUs = () => {
    return (
        <section id="about" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">
                            Our Foundation
                        </span>
                        <h2 className="mt-2 text-3xl md:text-5xl font-black text-gray-900 leading-tight">
                            About Academic <span className="text-primary">Compass</span>
                        </h2>
                        <div className="h-1.5 w-20 bg-secondary mt-4 rounded-full"></div>

                        <div className="mt-8 space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Academic Compass was founded to provide reliable, ethical, and student-focused academic guidance within Australia's higher education landscape.
                            </p>
                            <p>
                                We understand the challenges students face—tight deadlines, complex research expectations, academic integrity standards, and pressure to perform. Our role is to guide, mentor, and support students so they can succeed independently and confidently.
                            </p>
                            <p className="font-semibold text-gray-900">
                                Our consultants include experienced academics, researchers, and education professionals with strong knowledge of Australian universities and assessment frameworks.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-2 gap-6">
                            {[
                                { icon: <Shield className="w-6 h-6" />, title: "Academic Integrity First" },
                                { icon: <Sparkles className="w-6 h-6" />, title: "Clarity over Complexity" },
                                { icon: <UserCheck className="w-6 h-6" />, title: "Student Growth" },
                                { icon: <BarChart2 className="w-6 h-6" />, title: "Transparency" },
                            ].map((value) => (
                                <div key={value.title} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm transition-transform hover:-translate-y-1">
                                    <div className="text-primary">{value.icon}</div>
                                    <span className="font-bold text-gray-900 text-sm leading-tight">{value.title}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative lg:mt-10"
                    >
                        <div className="aspect-[4/5] bg-white rounded-[3rem] shadow-2xl overflow-hidden p-1 lg:rotate-2 group">
                            <div className="w-full h-full bg-primary rounded-[2.8rem] flex flex-col justify-end p-10 relative overflow-hidden transition-all group-hover:p-12">
                                <Image
                                    src="/image_about.png"
                                    alt="About Academic Compass"
                                    fill
                                    className="object-cover opacity-40 mix-blend-overlay transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Decorative circle */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>

                                <div className="relative z-10">
                                    <div className="text-secondary text-6xl font-black mb-6 italic opacity-100">"SUCCESS"</div>
                                    <p className="text-white text-2xl font-medium leading-relaxed mb-8">
                                        We don't just help students complete tasks—we help them understand, improve, and succeed.
                                    </p>
                                    <div className="w-16 h-1 w-full bg-secondary/50 rounded-full"></div>
                                </div>
                            </div>
                        </div>


                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
