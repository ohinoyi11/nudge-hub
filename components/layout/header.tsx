"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "About", href: "/#about" },
    { label: "What we do", href: "/#services" },
    { label: "Our work", href: "/#work" },
    { label: "Team", href: "/#team" },
    { label: "Programmes", href: "/#programmes" },
    { label: "Contact", href: "/#contact" },
];

export function Header() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";
    const isHeaderSolid = isScrolled || isMenuOpen || !isHome;

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 40);
    });

    return (
        <motion.header
            className={cn(
                "site-header fixed inset-x-0 top-0 z-50 w-full transition-colors duration-300",
                isHeaderSolid ? "is-solid" : "bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="site-header-inner">
                <Link href="/" className="site-header-logo" aria-label="Nudge Innovation Hub home">
                    <Image src="/brands/logo-horizontal-reference.png" alt="Nudge Innovation Hub" width={652} height={144} priority />
                </Link>

                <nav
                    id="primary-navigation"
                    className={cn("site-nav", isMenuOpen && "is-open")}
                >
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="site-header-actions">
                    <Link href="/contact" className="site-header-cta">
                        Start a project
                    </Link>
                    <button
                        type="button"
                        className="site-menu-trigger"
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
