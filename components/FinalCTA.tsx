"use client";

import { Button } from "./ui/Button";
import { Smartphone, Download } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PhoneFrame } from "./ui/PhoneFrame";
import { StatusBar, HomeIndicator } from "./ui/ScreenElements";

export function FinalCTA() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const rotate1 = useTransform(scrollYProgress, [0, 1], [-5, 5]);
    const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -15]);

    return (
        <section ref={containerRef} className="py-24 md:py-48 bg-cream overflow-hidden">
            <div className="container mx-auto px-2 md:px-4">
                <div className="bg-neon rounded-[3rem] p-8 md:p-24 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl">

                    {/* Animated Background Noise */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

                    <div className="relative z-10 max-w-5xl flex flex-col items-center gap-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col items-center"
                        >
                            <h2 className="text-[15vw] md:text-[10rem] font-black leading-[0.8] tracking-tighter text-charcoal uppercase mb-8 mix-blend-darken">
                                Start <br /> Now
                            </h2>
                            <p className="text-xl md:text-3xl font-bold text-charcoal/80 max-w-2xl">
                                Join 50,000+ people skipping the post office line today.
                            </p>
                        </motion.div>

                        <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
                            <Button size="lg" className="h-20 px-12 text-xl rounded-full bg-charcoal text-white hover:bg-white hover:text-charcoal border-4 border-charcoal transition-all duration-300 font-black tracking-tight w-full md:w-auto">
                                App Store <Download className="ml-3 w-6 h-6" />
                            </Button>
                            <Button size="lg" variant="outline" className="h-20 px-12 text-xl rounded-full border-4 border-charcoal text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300 font-black tracking-tight w-full md:w-auto">
                                Google Play <Smartphone className="ml-3 w-6 h-6" />
                            </Button>
                        </div>
                    </div>

                    {/* Floating Phones Decor */}
                    <motion.div style={{ y, rotate: rotate2 }} className="absolute -bottom-20 -left-20 md:left-20 w-[200px] h-[430px] md:w-[250px] md:h-[540px] hidden lg:block scale-75 xl:scale-100">
                        <PhoneFrame className="h-full w-full shadow-2xl">
                            <StatusBar time="9:41" />
                            <div className="w-full h-full bg-[#f5f5f0] flex flex-col pt-12 relative overflow-hidden">
                                <div className="px-5 pb-4">
                                    <h2 className="text-3xl font-black text-[#080808] leading-none mb-2">My<br />Shipments</h2>
                                </div>
                                <div className="flex-1 px-4 space-y-3">
                                    <div className="w-full h-24 bg-white rounded-2xl shadow-sm border border-gray-200 p-3 flex gap-3 items-center">
                                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                                            <div className="w-8 h-8 rounded-full bg-neon"></div>
                                        </div>
                                        <div>
                                            <div className="w-20 h-3 bg-gray-200 rounded-full mb-2"></div>
                                            <div className="w-12 h-2 bg-gray-100 rounded-full"></div>
                                        </div>
                                    </div>
                                    <div className="w-full h-24 bg-white rounded-2xl shadow-sm border border-gray-200 p-3 flex gap-3 items-center opacity-60">
                                        <div className="w-16 h-16 bg-gray-100 rounded-xl"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="w-full h-3 bg-gray-200 rounded-full"></div>
                                            <div className="w-1/2 h-2 bg-gray-100 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-white border-t border-gray-100">
                                    <div className="w-full h-12 bg-[#080808] rounded-xl flex items-center justify-center text-white font-bold">New Shipment</div>
                                </div>
                                <HomeIndicator />
                            </div>
                        </PhoneFrame>
                    </motion.div>

                    <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [50, -150]), rotate: rotate1 }} className="absolute -top-20 -right-20 md:right-20 w-[200px] h-[430px] md:w-[250px] md:h-[540px] hidden lg:block scale-75 xl:scale-100">
                        <PhoneFrame className="h-full w-full shadow-2xl">
                            <StatusBar time="16:20" />
                            <div className="w-full h-full bg-[#080808] flex flex-col pt-12 relative overflow-hidden">
                                <div className="absolute inset-0 bg-neon/10"></div>
                                <div className="relative z-10 px-5 pt-4 pb-2">
                                    <div className="inline-block px-3 py-1 rounded-full bg-neon text-[#080808] font-bold text-xs uppercase mb-2">Earning Mode</div>
                                    <h2 className="text-3xl font-black text-white leading-none">$480.00</h2>
                                    <p className="text-gray-400 text-sm font-medium">Total Earnings</p>
                                </div>
                                <div className="flex-1 mt-4 mx-4 bg-[#1c1c1e] rounded-t-3xl p-4 overflow-hidden relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="text-white font-bold">Today</div>
                                        <div className="text-neon text-xs font-bold">See All</div>
                                    </div>
                                    <div className="space-y-3">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700"></div>
                                                <div className="flex-1">
                                                    <div className="w-20 h-2 bg-gray-600 rounded-full mb-1"></div>
                                                    <div className="w-10 h-2 bg-gray-700 rounded-full"></div>
                                                </div>
                                                <div className="text-white font-bold">+$120</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <HomeIndicator />
                            </div>
                        </PhoneFrame>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
