'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CouponProps {
    code: string;
    desc: string;
    color: string;
}

export function CouponCard({ code, desc, color }: CouponProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        toast.success(`Coupon ${code} Copied!`);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className={`relative p-4 rounded-xl border border-dashed border-primary/20 bg-background/50 backdrop-blur-sm flex flex-col items-center justify-between gap-2 shadow-sm hover:shadow-md transition-all ${color}`}
        >
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{desc}</div>
            <div className="text-lg font-black font-mono tracking-widest text-primary border-2 border-primary/10 border-dashed px-3 py-1 bg-primary/5 rounded">
                {code}
            </div>
            <Button
                size="sm"
                variant={copied ? "default" : "outline"}
                className="w-full h-8 text-xs rounded-full transition-all"
                onClick={handleCopy}
            >
                <AnimatePresence mode="wait">
                    {copied ? (
                        <motion.div
                            key="check"
                            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                            className="flex items-center gap-1"
                        >
                            <Check className="w-3 h-3" /> Copied
                        </motion.div>
                    ) : (
                        <motion.div
                            key="copy"
                            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                            className="flex items-center gap-1"
                        >
                            <Copy className="w-3 h-3" /> Copy Code
                        </motion.div>
                    )}
                </AnimatePresence>
            </Button>
        </motion.div>
    );
}
