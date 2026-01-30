"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Search, Compass, Target } from "lucide-react";

const services = [
    {
        title: "Academic Consultation & Mentoring",
        description:
            "One-to-one guidance tailored to your course, university, and academic goals. We help you understand requirements, plan workloads, and improve academic performance.",
        icon: <GraduationCap className="w-8 h-8 text-primary" />,
        color: "bg-blue-50",
    },
    {
        title: "Assignment Support & Academic Editing",
        description:
            "We provide structured guidance, feedback, and professional editing to improve clarity, coherence, and academic standards—aligned with Australian university expectations.",
        note: "Note: We support learning and improvement. We do not promote academic misconduct.",
        icon: <BookOpen className="w-8 h-8 text-primary" />,
        color: "bg-amber-50",
    },
    {
        title: "Research & Dissertation Support",
        description:
            "Support across proposal development, research design, literature review structuring, methodology guidance, and final review for Honours, Master's, and PhD students.",
        icon: <Search className="w-8 h-8 text-primary" />,
        color: "bg-indigo-50",
    },
    {
        title: "University & Course Advisory",
        description:
            "Confused about course selection or academic pathways? We help you choose the right programs aligned with your career goals within the Australian education system.",
        icon: <Compass className="w-8 h-8 text-primary" />,
        color: "bg-green-50",
    },
    {
        title: "Career-Aligned Academic Planning",
        description:
            "We connect academic decisions with long-term career outcomes, helping you build skills, credentials, and research focus that employers value.",
        icon: <Target className="w-8 h-8 text-primary" />,
        color: "bg-rose-50",
    },
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold tracking-widest uppercase text-sm"
                    >
                        Specialist Support
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-2 text-3xl md:text-5xl font-black text-gray-900 leading-tight"
                    >
                        Our Strategic Services
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="h-1.5 w-24 bg-secondary mx-auto mt-4 rounded-full"
                    ></motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-150 group-hover:bg-primary/10"></div>

                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700">
                                {service.description}
                            </p>

                            {service.note && (
                                <p className="mt-4 text-xs font-semibold text-primary/70 italic border-l-2 border-primary/20 pl-3">
                                    {service.note}
                                </p>
                            )}
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Services;
