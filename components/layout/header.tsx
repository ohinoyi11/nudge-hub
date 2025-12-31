import Link from "next/link";
import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    {/* Logo placeholder, using text for now */}
                    <span className="text-brand-blue">Nudge</span>Hub
                </Link>

                <nav className="hidden md:flex gap-8">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-zinc-600 hover:text-brand-black transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="primary" size="sm" href="/contact">
                        Get Started
                    </Button>
                    {/* Mobile menu trigger would go here */}
                </div>
            </div>
        </header>
    );
}
