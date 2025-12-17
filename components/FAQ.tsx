"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
    {
        question: "How do I become a traveler?",
        answer: "Download the app, verify your ID, and list your trip. We'll match you with a sender instantly.",
    },
    {
        question: "Is there insurance?",
        answer: "Yes. Every document is insured up to $500 USD. Premium coverage available for $2/trip.",
    },
    {
        question: "How fast is delivery?",
        answer: "As fast as a flight. Same-day for regional, ~24h for international. You'll see the ETA before booking.",
    },
    {
        question: "Is it legal?",
        answer: "Absolutely. You are acting as a private courier. We ensure full compliance with aviation security regulations.",
    },
    {
        question: "What if the flight is delayed?",
        answer: "We track flights in real-time. The recipient is notified instantly, and you can re-coordinate via the app chat.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-32 bg-cream">
            <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-charcoal mb-4">
                        Common <br /> Queries
                    </h2>
                    <p className="text-xl text-gray-500 max-w-lg">Everything you need to know about p2p delivery.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`group relative overflow-hidden rounded-[2rem] transition-all duration-500 ease-out border-2 ${isOpen ? "bg-charcoal border-charcoal" : "bg-white border-transparent hover:border-gray-200"}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full flex items-center justify-between p-8 md:p-10 text-left transition-colors relative z-10"
                                >
                                    <span className={`text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-300 ${isOpen ? "text-cream" : "text-charcoal"}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? "bg-neon rotate-45" : "bg-gray-100 group-hover:bg-gray-200"}`}>
                                        <Plus className={`w-6 h-6 transition-colors ${isOpen ? "text-charcoal" : "text-charcoal"}`} strokeWidth={2} />
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                                        >
                                            <div className="p-10 pt-0">
                                                <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-2xl">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
