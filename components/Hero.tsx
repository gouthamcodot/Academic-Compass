"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative w-full h-screen min-h-[600px] flex items-center pt-20 overflow-hidden bg-primary">
            {/* Solid Background with subtle shapes */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary/95 to-primary/90"></div>

            {/* Shapes for aesthetic */}
            <div className="absolute top-1/4 -right-20 w-80 h-80 bg-secondary/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-3xl md:text-4xl lg:text-6xl font-extrabold text-white leading-tight">
                            Your trusted guide to <span className="text-secondary text-balance">academic and career success in Australia</span>
                        </h1>
                        <p className="mt-6 text-md md:text-lg text-white/90 max-w-2xl leading-relaxed">
                            Academic Compass supports students and professionals with expert academic guidance, research assistance, and career-focused consulting.
                        </p>
                        <p className="mt-4 text-white/80 max-w-xl">
                            From university admissions to ongoing academic support, we help you make confident, informed decisions at every stage of your journey.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#contact"
                                className="inline-flex items-center justify-center bg-secondary text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-secondary/30 group"
                            >
                                Book a consultation
                                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="#services"
                                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all shadow-lg"
                            >
                                Our Services
                            </Link>
                        </div>
                    </motion.div>

                    {/* This is where an image or abstract graphic would go */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:block relative"
                    >
                        <div className="relative z-10 bg-white rounded-[2rem] p-1 border border-white/20 shadow-2xl overflow-hidden aspect-square h-[450px] w-full max-w-[650px] mx-auto flex items-center justify-center">
                            <Image
                                src="/image.png"
                                alt="Academic Compass Excellence"
                                fill
                                className="object-cover rounded-2xl"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-secondary rounded-tl-xl"></div>
                        <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-secondary rounded-br-xl"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
