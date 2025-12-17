"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CircleDollarSign, DoorOpen, Globe, Clock, ArrowUpRight } from "lucide-react";

const features = [
    {
        title: "Door to Door",
        description: "We pick up from your location and deliver directly to the recipient's hands worldwide.",
        icon: DoorOpen,
        span: "col-span-1 lg:col-span-1",
        color: "bg-cream",
        rotation: "rotate-1"
    },
    {
        title: "Flexible Pricing",
        description: "Multiple offers. Choose the traveler that fits your timeline and wallet.",
        icon: CircleDollarSign,
        span: "col-span-1 lg:col-span-1",
        color: "bg-cream",
        rotation: "-rotate-1"
    },
    {
        title: "Global Reach",
        description: "Access a network of travelers moving between 150+ countries daily. No borders, just people.",
        icon: Globe,
        span: "col-span-1 lg:col-span-2",
        color: "bg-neon",
        isPrimary: true,
        rotation: "rotate-2"
    },
    {
        title: "Secure Handling",
        description: "Verified ID checks and biometric matching for every traveler.",
        icon: ShieldCheck,
        span: "col-span-1 lg:col-span-1",
        color: "bg-charcoal text-white",
        rotation: "-rotate-2"
    },
    {
        title: "Real-time Tracking",
        description: "GPS live updates from pickup to final handover.",
        icon: Clock,
        span: "col-span-1 lg:col-span-1",
        color: "bg-cream",
        rotation: "rotate-1"
    },
];

export function ValueProposition() {
    return (
        <section className="py-32 bg-charcoal text-cream relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon/5 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col gap-12 text-left mb-20 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase mb-8">
                            <span className="text-neon block">Faster.</span>
                            <span className="block">Cheaper.</span>
                            <span className="block text-white/50">Safer.</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl font-light">
                            Traditional couriers are slow and expensive. We leverage the wasted capacity of millions of travelers.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[340px]">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            className={`p-10 rounded-[2.5rem] border-4 border-transparent hover:border-neon transition-all duration-300 relative overflow-hidden group flex flex-col justify-between ${feature.span} ${feature.color} ${feature.rotation} hover:rotate-0 hover:scale-[1.02] shadow-2xl hover:shadow-neon/20`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            viewport={{ margin: "-100px" }}
                        >
                            <div className="flex justify-between items-start relative z-20">
                                <div className={`p-5 rounded-2xl ${feature.title === "Secure Handling" ? "bg-neon text-charcoal" : "bg-charcoal text-white"} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                                    <feature.icon className="w-10 h-10" strokeWidth={1.5} />
                                </div>
                                {feature.isPrimary && (
                                    <div className="w-12 h-12 bg-charcoal rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-300">
                                        <ArrowUpRight className="text-neon w-6 h-6" />
                                    </div>
                                )}
                            </div>

                            <div className="relative z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className={`text-4xl font-black tracking-tighter mb-4 leading-none ${feature.title === "Secure Handling" ? "text-white" : "text-charcoal"}`}>{feature.title}</h3>
                                <p className={`text-xl font-medium leading-relaxed max-w-[90%] ${feature.title === "Secure Handling" ? "text-gray-400" : "text-gray-600"} opacity-80 group-hover:opacity-100 transition-opacity`}>
                                    {feature.description}
                                </p>
                            </div>

                            {/* Hover Texture */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none transition-opacity duration-500 z-10"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
