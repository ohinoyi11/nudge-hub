import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-zinc-50 text-zinc-600">
            <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-brand-black">
                            <span className="text-brand-blue">Nudge</span>Hub
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed">
                            De-risking innovation, building ventures, and empowering creators across Africa.
                        </p>
                    </div>

                    {FOOTER_COLUMNS.map((col) => (
                        <div key={col.title}>
                            <h3 className="font-semibold text-zinc-900">{col.title}</h3>
                            <ul className="mt-4 space-y-3 text-sm">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="hover:text-brand-blue transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex flex-col items-center justify-between border-t border-zinc-200 pt-8 md:flex-row text-sm">
                    <p>&copy; {new Date().getFullYear()} Nudge Innovation Hub. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-brand-black">Privacy</Link>
                        <Link href="/terms" className="hover:text-brand-black">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
