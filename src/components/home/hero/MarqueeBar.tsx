'use client';

import { motion } from 'framer-motion';

const OFFERS = [
    "🔥 Mega Sale Live — Up to 70% OFF",
    "🎟️ Use Coupon: TRUST10 for Extra 10% OFF",
    "⚡ Flash Deals Ending Soon!",
    "🚚 Free Shipping on Orders Above ₹499",
    "💳 No Cost EMI Available"
];

export function MarqueeBar() {
    return (
        <div className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground py-2 overflow-hidden relative z-50">
            <div className="absolute inset-0 bg-white/5 opacity-10 blur-sm"></div>
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-12 px-4"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 25
                    }}
                >
                    {[...OFFERS, ...OFFERS, ...OFFERS].map((offer, i) => (
                        <span key={i} className="text-xs md:text-sm font-medium tracking-wide flex items-center gap-2">
                            {offer}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
