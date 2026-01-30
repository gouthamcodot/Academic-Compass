"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Image
                                src="/img/logo.png"
                                alt="Academic Compass Logo"
                                width={120}
                                height={120}
                                className="w-auto h-16 brightness-0 invert"
                            />
                        </Link>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Empowering students and professionals with expert academic guidance, research assistance, and career-focused consulting across Australia.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors hover:scale-110"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Home", href: "#" },
                                { name: "Services", href: "#services" },
                                { name: "Newsletter", href: "#newsletter" },
                                { name: "About Us", href: "#about" },
                                { name: "Contact", href: "#contact" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Our Services</h4>
                        <ul className="space-y-4">
                            {[
                                "Academic Consultation",
                                "Assignment Support",
                                "Research & Dissertation",
                                "University Advisory",
                                "Career Planning",
                            ].map((item) => (
                                <li key={item}>
                                    <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Academic Integrity</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            We support learning and improvement. We do not promote academic misconduct. All services are delivered with the highest ethical standards.
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm">
                            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                            Ethical & Plagiarism-Free
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Academic Compass. All rights reserved. Your trusted guide in Australia.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
