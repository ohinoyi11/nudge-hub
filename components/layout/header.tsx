"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Departments", href: "/departments" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];

export function Header() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 20);
    });

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300",
                isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-brand-slate py-2" : "py-4",
                !isScrolled && !isHome && "bg-brand-black shadow-sm"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    {isScrolled ? (
                        <Image src="/brands/logo-horizontal-black.png" alt="Nudge Innovation Hub" width={160} height={40} className="h-8 w-auto object-contain" priority />
                    ) : (
                        <Image src="/brands/logo-horizontal-white.png" alt="Nudge Innovation Hub" width={160} height={40} className="h-8 w-auto object-contain" priority />
                    )}
                </Link>

                <nav className="hidden md:flex gap-8">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-brand-blue",
                                isScrolled ? "text-zinc-600" : "text-white/90"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Button
                        variant={isScrolled ? "primary" : "secondary"}
                        size="sm"
                        href="/contact"
                        className={cn(
                            isScrolled
                                ? "bg-brand-blue text-white hover:bg-brand-blue/90"
                                : "bg-white text-brand-blue hover:bg-white/90 border-transparent shadow-none"
                        )}
                    >
                        Get Started
                    </Button>
                    {/* Mobile menu trigger would go here */}
                </div>
            </div>
        </motion.header>
    );
}
