"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">
                            Connectivity
                        </span>
                        <h2 className="mt-2 text-3xl md:text-5xl font-black text-gray-900 leading-tight font-outfit">
                            Get in Touch
                        </h2>
                        <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                            Have a question or need academic guidance? We’re here to help you navigate your academic journey with clarity.
                        </p>

                        <div className="mt-12 space-y-8">
                            {[
                                {
                                    icon: <Mail className="w-6 h-6 text-primary" />,
                                    label: "Email Us",
                                    value: "harvinder_07@yahoo.com",
                                },
                                {
                                    icon: <Phone className="w-6 h-6 text-primary" />,
                                    label: "WhatsApp / Call",
                                    value: "+61 451 957 421",
                                },
                                {
                                    icon: <MapPin className="w-6 h-6 text-primary" />,
                                    label: "Region",
                                    value: "Australia",
                                },
                                {
                                    icon: <Clock className="w-6 h-6 text-primary" />,
                                    label: "Consultation Hours",
                                    value: "Mon – Fri: 9:00 AM – 6:00 PM (AEST)",
                                },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-5 group">
                                    <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-primary/5 group-hover:border-primary/20 transition-all">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider">{item.label}</h4>
                                        <p className="text-gray-600 font-medium">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a message</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                                        placeholder="Email address"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Course / University</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
                                    placeholder="e.g. Master of IT - Monash University"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none shadow-sm"
                                    placeholder="How can we help you?"
                                    required
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 group text-lg"
                            >
                                Send Inquiry
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                            <p className="text-center text-sm text-gray-500 font-medium">
                                We typically respond within one business day.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
