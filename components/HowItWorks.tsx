"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Smartphone, Package, CheckCircle, CreditCard, ArrowRight, QrCode, Plane } from "lucide-react";
import { useRef, ElementType } from "react";
import { PhoneFrame } from "./ui/PhoneFrame";
import { StatusBar, HomeIndicator } from "./ui/ScreenElements";

const steps = [
    {
        id: "01",
        title: "Request Pickup",
        description: "Use the app to schedule a pickup. Our AI matches you with a verified traveler heading your way.",
        icon: Smartphone,
        color: "bg-charcoal",
        textColor: "text-cream"
    },
    {
        id: "02",
        title: "Hand Over",
        description: "Securely hand over your documents. Verify ID through the app and seal the package.",
        icon: Package,
        color: "bg-cream",
        textColor: "text-charcoal"
    },
    {
        id: "03",
        title: "Track Live",
        description: "Watch your documents fly across the globe in real-time with GPS tracking.",
        icon: CheckCircle,
        color: "bg-neon",
        textColor: "text-charcoal"
    },
    {
        id: "04",
        title: "Secure Pay",
        description: "Payment is released only after the recipient confirms delivery with a digital signature.",
        icon: CreditCard,
        color: "bg-charcoal",
        textColor: "text-cream"
    },
];

export function HowItWorks() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="bg-cream relative">
            {steps.map((step, i) => (
                <Step key={i} step={step} index={i} total={steps.length} />
            ))}
        </section>
    );
}

interface StepProp {
    id: string;
    title: string;
    description: string;
    icon: ElementType; // visual component
    color: string;
    textColor: string;
}

function Step({ step, total }: { step: StepProp, index: number, total: number }) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax for the number - moves slower
    const numberY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    // Visual Entrance: Blur -> Sharp + Scale
    const visualScale = useTransform(scrollYProgress, [0.1, 0.4], [0.8, 1]);
    const visualBlur = useTransform(scrollYProgress, [0.1, 0.4], ["blur(10px)", "blur(0px)"]);
    const visualOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

    const isDark = step.color === "bg-charcoal";

    return (
        <div ref={containerRef} className={`sticky top-0 h-screen flex items-center justify-center overflow-hidden ${step.color} ${step.textColor}`}>

            {/* Massive Background Number with Parallax */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden">
                <motion.span
                    style={{ y: numberY, scale: 1.5 }}
                    className="text-[50vw] font-black leading-none select-none tracking-tighter"
                >
                    {step.id}
                </motion.span>
            </div>

            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-10 order-2 lg:order-1"
                >
                    <div className="flex items-center gap-4 text-sm font-bold tracking-widest uppercase mb-4 opacity-50">
                        <span>Step {step.id} / {total}</span>
                        <div className="h-px bg-current flex-1"></div>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
                        {step.title}
                    </h2>
                    <p className="text-2xl font-medium max-w-lg opacity-80 leading-relaxed">
                        {step.description}
                    </p>
                    <div className="flex items-center gap-2 font-bold group cursor-pointer text-lg">
                        <span className="border-b-2 border-current pb-1">Read the guide</span>
                        <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                    </div>
                </motion.div>

                {/* Device Frame Visual */}
                <motion.div
                    style={{ scale: visualScale, filter: visualBlur, opacity: visualOpacity }}
                    className="relative h-[60vh] max-h-[700px] w-auto aspect-[9/19.5] mx-auto order-1 lg:order-2"
                >
                    <PhoneFrame className="w-full h-full shadow-2xl">
                        <StatusBar time="10:41" />
                        <div className={`w-full h-full flex flex-col pt-12 relative overflow-hidden ${isDark ? "bg-[#121212]" : "bg-white"}`}>

                            {/* App Header */}
                            <div className="px-6 pb-4 border-b border-black/5 dark:border-white/5 flex justify-between items-center">
                                <div className={`font-bold text-xl ${isDark ? "text-white" : "text-black"}`}>Zap!</div>
                                <div className={`w-8 h-8 rounded-full ${isDark ? "bg-white/10" : "bg-black/5"}`}></div>
                            </div>

                            {/* Specific Step UI */}
                            <div className="flex-1 p-6 flex flex-col items-center justify-center relative w-full">
                                {step.id === "01" && (
                                    <div className="w-full space-y-4">
                                        <div className={`p-4 rounded-2xl ${isDark ? "bg-[#1c1c1e] border-white/10" : "bg-gray-50 border-gray-200"} border shadow-sm`}>
                                            <div className="text-xs font-bold text-gray-400 uppercase mb-2">Pickup Location</div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-neon flex items-center justify-center">
                                                    <div className="w-3 h-3 bg-black rounded-full"></div>
                                                </div>
                                                <div className={`font-semibold ${isDark ? "text-white" : "text-black"}`}>SoHo, New York</div>
                                            </div>
                                        </div>
                                        <div className={`p-4 rounded-2xl ${isDark ? "bg-[#1c1c1e] border-white/10" : "bg-gray-50 border-gray-200"} border shadow-sm`}>
                                            <div className="text-xs font-bold text-gray-400 uppercase mb-2">Drop-off</div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                                                    <div className="w-3 h-3 bg-white rounded-full"></div>
                                                </div>
                                                <div className={`font-semibold ${isDark ? "text-white" : "text-black"}`}>Heathrow, London</div>
                                            </div>
                                        </div>
                                        <div className="w-full h-12 bg-neon rounded-xl flex items-center justify-center font-bold text-black mt-2 shadow-lg shadow-neon/20">
                                            Find Traveler
                                        </div>
                                    </div>
                                )}

                                {step.id === "02" && (
                                    <div className="flex flex-col items-center space-y-6 w-full">
                                        <div className="w-32 h-32 bg-white p-2 rounded-2xl shadow-lg rotate-3">
                                            <div className="w-full h-full border-4 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                                                <QrCode className="w-16 h-16 text-black opacity-80" />
                                            </div>
                                        </div>
                                        <div className={`text-center space-y-2 ${isDark ? "text-white" : "text-black"}`}>
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-500 text-sm font-bold">
                                                <CheckCircle className="w-4 h-4" /> ID Verified
                                            </div>
                                            <h3 className="text-xl font-bold">Handover Ready</h3>
                                            <p className="text-sm opacity-60">Scan to seal package</p>
                                        </div>
                                    </div>
                                )}

                                {step.id === "03" && (
                                    <div className="w-full space-y-4">
                                        <div className="flex items-center justify-between mb-2 px-1">
                                            <div className={`text-sm font-bold ${isDark ? "text-white" : "text-black"}`}>In Transit</div>
                                            <div className="text-neon text-xs font-bold uppercase">On Time</div>
                                        </div>

                                        {/* Flight Path Graphic */}
                                        <div className="h-32 w-full relative">
                                            <svg className="w-full h-full overflow-visible space-x-2">
                                                <path d="M 0 60 Q 150 0 300 60" stroke={isDark ? "#333" : "#ddd"} strokeWidth="4" fill="none" strokeDasharray="8 8" />
                                                <path d="M 0 60 Q 150 0 150 30" stroke={isDark ? "#CCFF00" : "#000"} strokeWidth="4" fill="none" />
                                                <circle cx="150" cy="30" r="6" fill={isDark ? "#CCFF00" : "#000"} />
                                            </svg>
                                            <div className="absolute top-0 left-[50%] -translate-x-1/2 -mt-2 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-lg">
                                                Over Atlantic
                                            </div>
                                        </div>

                                        <div className={`p-4 rounded-2xl ${isDark ? "bg-[#1c1c1e] border-white/10" : "bg-white border-gray-200"} border shadow-sm flex items-center gap-4`}>
                                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                                <Plane className="w-6 h-6 text-black" />
                                            </div>
                                            <div>
                                                <div className={`font-bold ${isDark ? "text-white" : "text-black"}`}>Flight BA117</div>
                                                <div className="text-xs text-gray-500">Arrives 14:20 PM</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {step.id === "04" && (
                                    <div className="flex flex-col items-center w-full px-4">
                                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/30">
                                            <CheckCircle className="w-10 h-10 text-white" strokeWidth={3} />
                                        </div>
                                        <h3 className={`text-3xl font-black mb-2 ${isDark ? "text-white" : "text-black"}`}>Payment Sent</h3>
                                        <p className="opacity-60 font-medium mb-8 text-center">Funds released to traveler</p>

                                        <div className={`w-full p-4 rounded-2xl ${isDark ? "bg-[#1c1c1e]" : "bg-gray-100"} flex justify-between items-center`}>
                                            <span className="opacity-70 font-medium">Total</span>
                                            <span className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>$120.00</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <HomeIndicator />
                        </div>
                    </PhoneFrame>
                </motion.div>
            </div>
        </div >
    )
}
