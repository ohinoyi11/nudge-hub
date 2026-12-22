import Link from "next/link";

const SERVICE_LINKS = [
    { label: "Innovation & R&D", href: "/services/innovation-rd" },
    { label: "Product & venture development", href: "/services/product-venture-development" },
    { label: "Media production", href: "/services/media-branding" },
    { label: "Research, M&E & learning", href: "/services/research-meal" },
    { label: "Training & knowledge products", href: "/services/training-knowledge-products" },
    { label: "Community programmes", href: "/contact" },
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
        <footer className="site-footer">
            <div className="home-wrap">
                <div className="site-footer-grid">
                    <div className="site-footer-brand">
                        <Link href="/">
                            NUDGE INNOVATION HUB
                        </Link>
                        <p>
                            A technology and innovation hub in Gombe, Nigeria: data, products, media, talent and consultancy for partners worldwide.
                        </p>
                        <address>
                            <a
                                href="https://maps.app.goo.gl/CABAkJYwYZFbSCCy5"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                03, Old Mile 3 Road, Along Gombe International Hotel,
                                <br />
                                Gombe, Gombe State, Nigeria
                            </a>
                        </address>
                    </div>

                    <div>
                        <h2>What we do</h2>
                        <ul>
                            {SERVICE_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2>Hub</h2>
                        <ul>
                            {HUB_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2>More</h2>
                        <ul>
                            <li>
                                <Link href="/contact">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy">
                                    Privacy policy
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://thenudgehub.com/terms"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Terms of service
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="site-footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Nudge Innovation Hub. All rights reserved.</p>
                    <p>Registered in Nigeria, RC 8460575</p>
                </div>
            </div>
        </footer>
    );
}
