"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "How it works", href: "#how-it-works" },
    { name: "Benefits", href: "#value-proposition" },
    { name: "Why Us", href: "#why-us" },
    { name: "Reviews", href: "#reviews" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
            >
                <div className="w-full max-w-5xl bg-charcoal/90 backdrop-blur-xl border border-white/10 rounded-full px-6 py-4 flex items-center justify-between shadow-2xl">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-neon rounded-full text-charcoal group-hover:rotate-12 transition-transform duration-300">
                            <Zap className="w-5 h-5 fill-current" strokeWidth={2.5} />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-white italic">Zap!</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="px-5 py-2 text-sm font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wide rounded-full hover:bg-white/5"
                                onClick={(e) => {
                                    e.preventDefault();
                                    const element = document.querySelector(link.href);
                                    element?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA & Mobile Menu Toggle */}
                    <div className="flex items-center gap-4">
                        <Button className="hidden md:inline-flex rounded-full px-6 h-10 font-bold bg-white text-charcoal hover:bg-neon hover:text-charcoal transition-colors border-none" variant="secondary" size="sm">
                            Get App
                        </Button>
                        <button
                            className="md:hidden text-white p-2"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl flex items-center justify-center p-4 md:hidden"
                    >
                        <div className="flex flex-col items-center gap-8 w-full max-w-sm">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-4xl font-black text-white hover:text-neon uppercase tracking-tighter"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="w-full pt-8"
                            >
                                <Button className="w-full h-16 text-xl font-bold rounded-full bg-neon text-charcoal hover:scale-105 transition-transform" onClick={() => setIsOpen(false)}>
                                    Download App
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
