import Link from "next/link";
import Image from "next/image";

const SERVICE_LINKS = [
    { label: "Innovation & R&D", href: "/services/innovation-rd" },
    { label: "Product & venture development", href: "/services/product-venture-development" },
    { label: "Media, branding & digital production", href: "/services/media-branding" },
    { label: "Research, M&E & learning", href: "/services/research-meal" },
    { label: "Training & knowledge products", href: "/services/training-knowledge-products" },
];

const HUB_LINKS = [
    { label: "About us", href: "/about" },
    { label: "Our work", href: "/work" },
    { label: "Departments", href: "/departments" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-hub-ink text-white">
            <div className="container mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">
                    <div>
                        <Link href="/" className="mb-6 flex items-center gap-2">
                            <Image src="/brands/logo-horizontal-white.png" alt="Nudge Innovation Hub" width={160} height={40} className="h-10 w-auto object-contain" />
                        </Link>
                        <p className="mt-6 text-sm leading-relaxed text-zinc-400">
                            A technology and innovation hub in Gombe, Nigeria: data, products, media, talent and consultancy for partners worldwide.
                        </p>
                        <address className="mt-5 text-sm not-italic leading-relaxed text-zinc-400">
                            <a
                                href="https://maps.app.goo.gl/CABAkJYwYZFbSCCy5"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors hover:text-white"
                            >
                                03, Old Mile 3 Road, Along Gombe International Hotel,
                                <br />
                                Gombe, Gombe State, Nigeria
                            </a>
                        </address>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-white">What we do</h2>
                        <ul className="mt-6 space-y-4 text-sm">
                            {SERVICE_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-zinc-400 transition-colors hover:text-white">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-white">Hub</h2>
                        <ul className="mt-6 space-y-4 text-sm">
                            {HUB_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-zinc-400 transition-colors hover:text-white">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-white">Legal</h2>
                        <ul className="mt-6 space-y-4 text-sm">
                            <li>
                                <Link href="/privacy" className="text-zinc-400 transition-colors hover:text-white">
                                    Privacy policy
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://thenudgehub.com/terms"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-400 transition-colors hover:text-white"
                                >
                                    Terms of service
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 flex flex-col justify-between border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row md:items-center">
                    <p>&copy; {new Date().getFullYear()} Nudge Innovation Hub. All rights reserved.</p>
                    <p className="mt-4 md:mt-0">Registered in Nigeria, RC 8460575</p>
                </div>
            </div>
        </footer>
    );
}
