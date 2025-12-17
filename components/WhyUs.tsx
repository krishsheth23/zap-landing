"use client";

import { motion } from "framer-motion";
import { Zap, HandCoins, Shield, Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";

const reasons = [
    {
        label: "Speed",
        icon: Zap,
        description: "Utilizing existing flight connections means your package is already moving.",
        stats: "24h Avg"
    },
    {
        label: "Savings",
        icon: HandCoins,
        description: "No fleet maintenance costs. We pass the savings directly to you.",
        stats: "-40% Cost"
    },
    {
        label: "Reliability",
        icon: Shield,
        description: "Travelers are vetted, rated, and verified. Insurance covers every trip.",
        stats: "100% Insured"
    },
    {
        label: "Simplicity",
        icon: Sparkles,
        description: "No complex waybills. Just snap a photo, weigh it, and send it.",
        stats: "3 Clicks"
    },
];

export function WhyUs() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="py-32 bg-cream overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Left: Interactive List */}
                    <div className="flex flex-col gap-8 order-2 lg:order-1">
                        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-charcoal mb-8">
                            Why We <br /> Win
                        </h2>

                        <div className="space-y-6">
                            {reasons.map((reason, i) => (
                                <div
                                    key={reason.label}
                                    className="group relative cursor-pointer"
                                    onMouseEnter={() => setActiveIndex(i)}
                                >
                                    <div className={`p-8 rounded-[2rem] border-4 transition-all duration-300 ${activeIndex === i ? "bg-charcoal border-charcoal text-cream shadow-2xl scale-[1.02]" : "bg-white border-transparent text-charcoal opacity-40 hover:opacity-100 hover:border-gray-200"}`}>
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-full ${activeIndex === i ? "bg-neon text-charcoal" : "bg-gray-100 text-charcoal"}`}>
                                                    <reason.icon className="w-8 h-8" strokeWidth={1.5} />
                                                </div>
                                                <h3 className={`text-3xl font-bold uppercase tracking-tight ${activeIndex === i ? "text-neon" : "text-charcoal"}`}>{reason.label}</h3>
                                            </div>
                                            <ArrowRight className={`w-8 h-8 transform transition-transform duration-300 ${activeIndex === i ? "rotate-0 text-neon" : "-rotate-45 opacity-0 group-hover:opacity-100"}`} />
                                        </div>

                                        <motion.div
                                            initial={false}
                                            animate={{ height: activeIndex === i ? "auto" : 0, opacity: activeIndex === i ? 1 : 0 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-xl font-medium opacity-80 pb-6 max-w-md">{reason.description}</p>
                                            <div className="inline-block px-5 py-2 bg-white/10 text-neon border border-neon/30 text-base font-bold rounded-full uppercase tracking-wider">
                                                {reason.stats}
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Dynamic Visuals */}
                    <div className="relative h-[800px] w-full order-1 lg:order-2 sticky top-24">
                        {reasons.map((reason, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                                animate={{
                                    opacity: activeIndex === i ? 1 : 0,
                                    scale: activeIndex === i ? 1 : 0.8,
                                    rotate: activeIndex === i ? 0 : 10,
                                    zIndex: activeIndex === i ? 10 : 0
                                }}
                                transition={{ duration: 0.5, ease: "backOut" }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            >
                                {/* Abstract Card Layout based on index */}
                                <div className={`w-full max-w-md aspect-[3/4] rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col border-4 border-charcoal ${i % 2 === 0 ? "bg-neon" : "bg-charcoal"}`}>
                                    {i === 0 && (
                                        <div className="text-charcoal p-12 flex flex-col h-full justify-between items-center text-center">
                                            <Zap className="w-48 h-48 stroke-1 fill-white/50" />
                                            <div>
                                                <div className="text-9xl font-black leading-none">24</div>
                                                <div className="text-3xl font-bold">HOURS</div>
                                            </div>
                                        </div>
                                    )}
                                    {i === 1 && (
                                        <div className="text-white p-12 flex flex-col h-full justify-center relative bg-charcoal">
                                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
                                            <div className="text-[10rem] font-black text-neon text-center leading-none tracking-tighter mix-blend-screen">-40%</div>
                                            <p className="text-center mt-8 font-bold text-3xl uppercase tracking-widest text-gray-500">Cheaper</p>
                                        </div>
                                    )}
                                    {i === 2 && (
                                        <div className="p-12 flex flex-col h-full justify-between bg-cream">
                                            <Shield className="w-40 h-40 text-charcoal self-center mt-12" strokeWidth={1} />
                                            <div className="bg-charcoal text-neon p-8 rounded-[2rem] text-center font-black text-2xl uppercase border-4 border-neon shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                                100% Verified
                                            </div>
                                        </div>
                                    )}
                                    {i === 3 && (
                                        <div className="text-cream p-12 flex flex-col h-full justify-center bg-gray-900 border-neon border-4">
                                            <div className="space-y-6">
                                                <div className="h-6 bg-gray-800 rounded-full w-full animate-pulse"></div>
                                                <div className="h-6 bg-gray-800 rounded-full w-2/3 animate-pulse"></div>
                                                <div className="h-32 bg-neon rounded-3xl w-full flex items-center justify-center text-charcoal font-black text-4xl shadow-[0_0_50px_rgba(204,255,0,0.3)]">
                                                    SENT!
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
