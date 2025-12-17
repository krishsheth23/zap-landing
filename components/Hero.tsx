"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "./ui/Button";
import { MagneticButton } from "./ui/MagneticButton";
import { ArrowUpRight, ArrowRight, Shield, Clock, Zap, Globe, Star } from "lucide-react";
import React, { useRef } from "react";
import { PhoneFrame } from "./ui/PhoneFrame";
import { easeOut } from "@/lib/motion";
import { StatusBar, HomeIndicator } from "./ui/ScreenElements";

export function Hero() {
    const ref = useRef<HTMLDivElement>(null);

    // Mouse tilt logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full min-h-screen bg-charcoal overflow-hidden flex items-center pt-24 pb-20 perspective-1000"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
            <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] bg-neon/10 blur-[120px] rounded-full pointer-events-none animate-pulse"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 h-full flex flex-col justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full">
                    {/* Typography / Left */}
                    <div className="col-span-1 lg:col-span-7 flex flex-col gap-10 lg:pr-12 relative z-20">
                        {/* Line 1: Slide Up + Fade */}
                        <motion.h1
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: easeOut }}
                            className="text-[10vw] lg:text-[6rem] leading-[0.9] font-medium text-cream tracking-tight mix-blend-difference"
                        >
                            URGENT
                        </motion.h1>

                        {/* Line 2: Scale 0.96 -> 1 */}
                        <motion.h1
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            className="text-[12vw] lg:text-[8rem] leading-[0.8] font-black text-cream tracking-tighter origin-left"
                        >
                            INTERNATIONAL
                        </motion.h1>

                        {/* Line 3: Neon Highlight Mask Wipe */}
                        <div className="relative overflow-hidden w-fit">
                            <motion.div
                                initial={{ x: "-100%" }}
                                animate={{ x: "0%" }}
                                transition={{ duration: 0.8, ease: "circOut", delay: 0.5 }}
                                className="absolute inset-0 bg-neon mix-blend-multiply z-10"
                            />
                            <h1 className="text-[12vw] lg:text-[8rem] leading-[0.8] font-black text-neon tracking-tighter">
                                DELIVERY
                            </h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="text-xl md:text-2xl text-cream/60 max-w-lg font-light leading-relaxed mt-4"
                        >
                            Don&apos;t trust the post. Trust a traveler. <br />
                            The fastest peer-to-peer delivery network.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2, duration: 0.5 }}
                            className="flex items-center gap-6 pt-4"
                        >
                            <MagneticButton>
                                <Button className="h-20 px-12 rounded-full bg-neon text-charcoal hover:bg-white text-xl font-bold tracking-tight transition-colors duration-300">
                                    Request Pickup <ArrowUpRight className="ml-2 w-6 h-6" />
                                </Button>
                            </MagneticButton>

                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-12 h-12 rounded-full bg-gray-800 border-2 border-charcoal"></div>
                                    ))}
                                </div>
                                <div className="text-sm font-medium text-cream/40">
                                    12k+ Deliveries
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* 3D Phone / Right */}
                    <div className="col-span-1 lg:col-span-5 h-[50vh] lg:h-auto flex items-center justify-center relative perspective-[2000px] z-10">
                        <motion.div
                            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                            className="relative w-[300px] h-[650px] rounded-[3rem] shadow-2xl"
                        >
                            {/* Floating Elements on top of phone */}
                            <motion.div
                                animate={{ y: [-15, 15, -15] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -right-16 top-32 bg-cream text-charcoal p-5 rounded-2xl shadow-xl z-20 font-bold text-lg border-2 border-charcoal"
                                style={{ translateZ: "60px" }}
                            >
                                NYC <span className="text-gray-400 mx-2">→</span> LHR
                            </motion.div>

                            <motion.div
                                animate={{ y: [15, -15, 15] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -left-12 bottom-40 bg-neon text-charcoal p-5 rounded-2xl shadow-xl z-20 font-bold text-lg border-2 border-charcoal"
                                style={{ translateZ: "50px" }}
                            >
                                $120 Earned
                            </motion.div>

                            {/* Phone Frame Component */}
                            <PhoneFrame className="h-full w-full shadow-2xl">
                                <StatusBar time="10:24" />

                                {/* Screen Content: Real App UI */}
                                <div className="w-full h-full bg-[#1C1C1E] flex flex-col relative overflow-hidden font-sans">

                                    {/* Map Background (Dark Mode) */}
                                    <div className="absolute inset-0 opacity-40">
                                        <div className="w-full h-full bg-[#121212]" style={{
                                            backgroundImage: "radial-gradient(#333 1.5px, transparent 1.5px)",
                                            backgroundSize: "24px 24px"
                                        }}></div>
                                        {/* Radar Pulse Animation */}
                                        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-neon/20 rounded-full animate-[ping_3s_linear_infinite]"></div>
                                        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-neon/10 rounded-full animate-[ping_3s_linear_infinite_1.5s]"></div>
                                    </div>

                                    {/* App Header (Native iOS Style) */}
                                    <div className="relative z-20 pt-[54px] pb-3 px-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
                                        <div className="text-[17px] font-semibold tracking-tight text-white/95 drop-shadow-md">Zap Now</div>
                                        <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-sm">
                                            <div className="w-4 h-4 rounded-full border-[1.5px] border-white/80"></div>
                                        </div>
                                    </div>

                                    {/* Main Content Area */}
                                    <div className="flex-1 relative z-10 flex flex-col justify-end">

                                        {/* Bottom Sheet Container */}
                                        <div className="bg-[#1C1C1E] rounded-t-[36px] shadow-[0_-8px_30px_rgba(0,0,0,0.6)] pt-2 pb-8 overflow-hidden border-t border-white/5 mx-1">
                                            {/* Sheet Handle */}
                                            <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mt-3 mb-6"></div>

                                            <div className="px-6 space-y-5">
                                                {/* Live Search Status Header */}
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-1.5 mb-1">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse shadow-[0_0_8px_rgba(204,255,0,0.8)]"></div>
                                                            <span className="text-[11px] font-bold text-neon uppercase tracking-wide">Live Search</span>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <h2 className="text-[20px] font-bold text-white tracking-tight">3 Travelers Nearby</h2>
                                                            {/* Route Badge */}
                                                            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/5">
                                                                <span className="text-[10px] font-bold text-gray-300">NYC</span>
                                                                <ArrowRight className="w-2.5 h-2.5 text-gray-500" />
                                                                <span className="text-[10px] font-bold text-gray-300">London</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Traveler List */}
                                                <div className="space-y-[1px] bg-white/5 rounded-2xl overflow-hidden border border-white/5">
                                                    {[1, 2, 3].map((_, i) => (
                                                        <div key={i} className="flex items-center justify-between p-3.5 bg-[#252528] active:bg-[#2c2c2f] transition-colors group relative">
                                                            <div className="flex items-center gap-3.5">
                                                                <div className="w-10 h-10 rounded-full bg-gray-700 relative overflow-hidden ring-1 ring-white/10">
                                                                    <Image src={`https://i.pravatar.cc/150?u=${i + 40}`} alt="User" fill className="object-cover" />
                                                                </div>
                                                                <div className="flex flex-col gap-0.5">
                                                                    <div className="text-[15px] font-medium text-white leading-none">Traveler {i + 1}</div>
                                                                    <div className="text-[13px] text-gray-500 font-medium leading-none">Leaving in {15 + i * 10}m</div>
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <div className="text-[15px] font-bold text-neon tracking-tight">$120</div>
                                                            </div>
                                                            {/* Separator */}
                                                            {i < 2 && <div className="absolute bottom-0 right-0 left-[60px] h-[1px] bg-white/5"></div>}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Toast / Earnings Badge */}
                                    <div className="absolute bottom-[34px] left-1/2 -translate-x-1/2 z-30 w-auto">
                                        <div className="animate-[slideUp_0.5s_ease-out_1s_both] flex items-center gap-2 px-4 py-2 bg-neon rounded-full shadow-[0_4px_12px_rgba(204,255,0,0.3)]">
                                            <div className="w-4 h-4 rounded-full bg-black/20 flex items-center justify-center">
                                                <ArrowUpRight className="w-2.5 h-2.5 text-black" strokeWidth={3} />
                                            </div>
                                            <span className="text-[13px] font-bold text-black tracking-tight">Est. Earnings: $120</span>
                                        </div>
                                    </div>

                                    <HomeIndicator />
                                </div>
                            </PhoneFrame>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
