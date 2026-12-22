import Link from "next/link";
import { ArrowRight, Box, Zap, Clapperboard, BarChart3, GraduationCap } from "lucide-react";
import { getAll } from "@/lib/content/loaders";
import { ServiceFM } from "@/lib/content/schema";
import type { ServiceKey } from "@/lib/content/types";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/shared/section";

// Mapping serviceKey to icons (approximate)
const ICONS: Record<ServiceKey, LucideIcon> = {
    "innovation-rd": Box,
    "product-venture-development": Zap,
    "media-branding": Clapperboard,
    "research-meal": BarChart3,
    "training-knowledge-products": GraduationCap,
};

export const metadata = {
    title: "Services - Nudge Innovation Hub",
    description: "End-to-end support for innovation, product development, and growth.",
};

export default async function ServicesIndex() {
    const services = await getAll<ServiceFM>("services");

    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Our Services</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-3xl">
                    Comprehensive support for every stage of the innovation lifecycle.
                </p>
            </Section>

            <Section>
                <div className="grid gap-8 md:grid-cols-2">
                    {services.map(({ slug, frontmatter }) => {
                        const Icon = ICONS[frontmatter.serviceKey];
                        return (
                            <Card key={slug} className="hover:shadow-lg transition-all">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-none">
                                        <div className="h-12 w-12 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900 border border-zinc-200">
                                            {Icon && <Icon className="h-6 w-6" />}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold mb-2">{frontmatter.title}</h2>
                                        <p className="text-zinc-600 mb-6 leading-relaxed">
                                            {frontmatter.description}
                                        </p>

                                        {frontmatter.timeline && (
                                            <div className="mb-6 inline-block bg-zinc-50 px-3 py-1 rounded-full text-xs font-medium text-zinc-600 border border-zinc-100">
                                                Timeline: {frontmatter.timeline}
                                            </div>
                                        )}

                                        <Link
                                            href={`/services/${slug}`}
                                            className="flex items-center text-brand-blue font-medium hover:underline underline-offset-4"
                                        >
                                            View Details <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </Section>
        </>
    );
}
