'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';

const BADGES = [
    { icon: ShieldCheck, label: "Verified Sellers" },
    { icon: CreditCard, label: "PCI-DSS Payments" },
    { icon: Truck, label: "Fast Delivery" },
    { icon: RotateCcw, label: "Easy Returns" },
];

export function TrustIndicators() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {BADGES.map((badge, i) => (
                <motion.div
                    key={i}
                    whileHover={{ y: -5, boxShadow: "0px 5px 15px rgba(0,0,0,0.05)" }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background/60 border border-primary/10 backdrop-blur-sm transition-all cursor-default"
                >
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                        <badge.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-foreground/90">{badge.label}</span>
                </motion.div>
            ))}
        </div>
    );
}
