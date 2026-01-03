"use client";

import { motion } from "framer-motion";

export function HeroTitle() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { y: 40, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                ease: [0.16, 1, 0.3, 1], // Custom ease for "premium" feel
                duration: 1,
            }
        },
    };

    return (
        <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="text-4xl font-black tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-balance leading-[0.95]"
        >
            <motion.div variants={item} className="inline-block text-white">
                GUIDING
            </motion.div>
            <br />
            <motion.div variants={item} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 pb-2">
                TRANSFORMATION
            </motion.div>
            <br />
            <motion.div variants={item} className="inline-block text-brand-blue">
                THROUGH INNOVATION
            </motion.div>
        </motion.h1>
    );
}
