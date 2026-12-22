"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";
    const isHeaderSolid = isScrolled || isMenuOpen || !isHome;

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 20);
    });

    return (
        <motion.header
            className={cn(
                "fixed inset-x-0 top-0 z-50 w-full transition-colors duration-300",
                isHeaderSolid ? "bg-hub-ink/95 backdrop-blur-md shadow-sm border-b border-white/10 py-2" : "bg-transparent py-4"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/brands/logo-horizontal-white.png" alt="Nudge Innovation Hub" width={160} height={40} className="h-8 w-auto object-contain" priority />
                </Link>

                <nav
                    id="primary-navigation"
                    className={cn(
                        "text-sm font-medium",
                        isMenuOpen
                            ? "absolute left-0 right-0 top-full z-50 flex flex-col gap-0 border-t border-white/10 bg-hub-black px-4 pb-4 shadow-xl md:static md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none"
                            : "hidden md:flex md:gap-8"
                    )}
                >
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={cn(
                                "border-b border-white/10 py-3 text-white/90 transition-colors hover:text-hub-focus md:border-0 md:py-0",
                                "last:border-0"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Button
                        variant={isHeaderSolid ? "primary" : "secondary"}
                        size="sm"
                        href="/contact"
                        className={cn(
                            "hidden md:flex",
                            isHeaderSolid
                                ? "bg-brand-blue text-white hover:bg-brand-blue/90"
                                : "border-transparent bg-white text-brand-blue shadow-none hover:bg-white/90"
                        )}
                    >
                        Get Started
                    </Button>
                    <button
                        type="button"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/35 text-white md:hidden"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="primary-navigation"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </div>
        </motion.header>
    );
}
