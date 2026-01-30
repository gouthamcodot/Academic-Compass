"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

const Newsletter = () => {
    return (
        <section id="newsletter" className="py-24 bg-primary text-white overflow-hidden relative">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-secondary font-bold tracking-widest uppercase text-sm">
                            Stay Informed
                        </span>
                        <h2 className="mt-2 text-3xl md:text-5xl font-black leading-tight text-white font-outfit">
                            Academic Compass Insights
                        </h2>
                        <p className="mt-6 text-white/80 text-lg leading-relaxed max-w-xl">
                            Practical guidance for students navigating Australian education. Subscribe to receive academic tips, writing best practices, and important deadlines.
                        </p>

                        <ul className="mt-10 space-y-4">
                            {[
                                "Academic tips and study strategies",
                                "Updates on Australian university policies",
                                "Research and writing best practices",
                                "Career planning insights for students",
                                "Important academic deadlines and trends",
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                    <span className="text-white/90">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-8 text-sm text-white/60 italic">
                            No spam. Clear, useful content—only when it matters.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl relative"
                    >
                        {/* Abstract shape for the card */}
                        <div className="absolute -top-4 -right-4 w-16 h-16 bg-secondary rounded-2xl -z-10 rotate-12"></div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscribe to our newsletter</h3>
                        <p className="text-gray-600 mb-8">Get the latest insights delivered straight to your inbox.</p>

                        <form className="space-y-4">
                            <div>
                                <input
                                    type="email"
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-gray-900 font-medium"
                                    placeholder="Your professional email"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-secondary text-white font-bold py-4 rounded-2xl shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all flex items-center justify-center gap-3 group text-lg"
                            >
                                Join Now
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
