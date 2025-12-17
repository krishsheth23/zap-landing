"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
    {
        name: "Sarah Jenkins",
        role: "Legal Assistant",
        text: "Zap! saved us when we needed original contracts in London overnight. Absolutely brilliant service.",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Architect",
        text: "Sending blueprints to clients vertically has never been faster. The traveler was professional.",
        rating: 5,
    },
    {
        name: "Elena Rodriguez",
        role: "Student",
        text: "I forgot my visa documents at home. Zap! got them to me in time for my appointment. Life saver!",
        rating: 5,
    },
    {
        name: "David Kim",
        role: "Freelancer",
        text: "Much cheaper than traditional courier services and surprisingly faster. Highly recommend.",
        rating: 4,
    },
    {
        name: "James Wilson",
        role: "Director",
        text: "We use Zap! for all our urgent inter-office mail. It's secure, fast, and simply works.",
        rating: 5,
    }
];

// Duplicate reviews for infinite scroll
const marqueeReviews = [...reviews, ...reviews, ...reviews];

export function Reviews() {
    return (
        <section className="py-32 bg-charcoal text-cream overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 mb-20 text-center">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white">
                    Community <span className="text-neon">Love</span>
                </h2>
            </div>

            <div className="relative w-full overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-charcoal to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-charcoal to-transparent z-10"></div>

                <motion.div
                    animate={{ x: "-33.33%" }}
                    transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                    className="flex gap-8 w-fit pl-4"
                    style={{ width: "fit-content" }}
                >
                    {marqueeReviews.map((review, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.05, rotate: (i % 2 === 0 ? 2 : -2), zIndex: 10 }}
                            className="w-[300px] md:w-[400px] p-8 rounded-[2rem] bg-gray-900 border border-gray-800 shrink-0 flex flex-col gap-6 cursor-grab active:cursor-grabbing hover:border-neon transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-neon to-green-500 flex items-center justify-center font-bold text-charcoal text-xl">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white">{review.name}</h4>
                                    <p className="text-sm text-gray-400">{review.role}</p>
                                </div>
                            </div>
                            <p className="text-gray-300 font-medium leading-relaxed">
                                &quot;{review.text}&quot;
                            </p>
                            <div className="flex gap-1 mt-auto">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-5 h-5 ${i < review.rating ? "fill-neon text-neon" : "fill-gray-800 text-gray-800"}`}
                                        strokeWidth={0}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
