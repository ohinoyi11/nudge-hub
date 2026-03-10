import Link from "next/link";
import Image from "next/image";
import { FOOTER_COLUMNS } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-brand-black text-white border-t border-white/10">
            <div className="container mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Image src="/brands/logo-horizontal-white.png" alt="Nudge Innovation Hub" width={160} height={40} className="h-10 w-auto object-contain" />
                        </Link>
                        <p className="mt-6 text-sm leading-relaxed text-zinc-400">
                            Guiding Transformation Through Innovation.
                        </p>
                    </div>

                    {FOOTER_COLUMNS.map((col) => (
                        <div key={col.title}>
                            <h3 className="font-bold text-lg text-brand-blue font-poppins">{col.title}</h3>
                            <ul className="mt-6 space-y-4 text-sm">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-zinc-400 hover:text-white transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-16 flex flex-col items-center justify-between border-t border-white/10 pt-8 md:flex-row text-sm text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} Nudge Innovation Hub. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white">Privacy</Link>
                        <Link href="/terms" className="hover:text-white">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
