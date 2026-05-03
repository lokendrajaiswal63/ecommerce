'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer } from 'lucide-react';

export function CountdownTimer() {
    const [time, setTime] = useState({ h: 2, m: 14, s: 39 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prev => {
                if (prev.s > 0) return { ...prev, s: prev.s - 1 };
                if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
                if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
                return { h: 2, m: 14, s: 39 }; // Reset loop
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const format = (num: number) => num.toString().padStart(2, '0');

    return (
        <motion.div
            className="flex items-center gap-3 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg shadow-red-500/30 w-fit"
            animate={{ boxShadow: ["0px 0px 10px rgba(220,38,38,0.3)", "0px 0px 20px rgba(220,38,38,0.6)", "0px 0px 10px rgba(220,38,38,0.3)"] }}
            transition={{ repeat: Infinity, duration: 2 }}
        >
            <Timer className="w-5 h-5 animate-pulse" />
            <div className="font-bold font-mono text-lg tracking-widest">
                <span className="inline-block w-8 text-center">{format(time.h)}</span>:
                <span className="inline-block w-8 text-center">{format(time.m)}</span>:
                <span className="inline-block w-8 text-center">{format(time.s)}</span>
            </div>
            <span className="text-xs font-medium uppercase opacity-90 hidden sm:inline-block">Time Left</span>
        </motion.div>
    );
}
