import { getBySlug, getStaticParams } from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { DepartmentFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export async function generateStaticParams() {
    return getStaticParams("departments");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<DepartmentFM>("departments", slug);
    return {
        title: `${item.frontmatter.title} - Nudge Innovation Hub`,
        description: item.frontmatter.description,
    };
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<DepartmentFM>("departments", slug);
    const { title, description, primaryCTA, secondaryCTA, capabilities, process, outputs, faqs } = item.frontmatter;

    return (
        <>
            {/* Header */}
            <Section className="bg-zinc-50 border-b border-zinc-200 py-16">
                <div className="max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">{title}</h1>
                    <p className="text-xl text-zinc-600 leading-relaxed mb-8">{description}</p>
                    <div className="flex flex-wrap gap-4">
                        {primaryCTA && (
                            <Button href={primaryCTA.href}>{primaryCTA.label}</Button>
                        )}
                        {secondaryCTA && (
                            <Button variant="outline" href={secondaryCTA.href}>{secondaryCTA.label}</Button>
                        )}
                    </div>
                </div>
            </Section>

            <div className="container mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-8">
                    <div className="prose prose-zinc prose-lg max-w-none">
                        <MDXRemote source={item.mdx} components={mdxComponents} />
                    </div>

                    {/* Process Section */}
                    {process.length > 0 && (
                        <div className="mt-16 border-t border-zinc-100 pt-12">
                            <h2 className="text-2xl font-bold mb-8">How We Work</h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                {process.map((step, i) => (
                                    <div key={i} className="flex gap-4">
                                        <span className="flex-none flex items-center justify-center w-8 h-8 rounded-full bg-brand-blue text-white font-bold text-sm">
                                            {i + 1}
                                        </span>
                                        <p className="font-medium text-zinc-800 pt-1">{step}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* FAQs Section */}
                    {faqs.length > 0 && (
                        <div className="mt-16 border-t border-zinc-100 pt-12">
                            <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
                            <div className="space-y-8">
                                {faqs.map((faq, i) => (
                                    <div key={i}>
                                        <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                                        <p className="text-zinc-600">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-10">
                    {/* Capabilities Widget */}
                    <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                        <h3 className="font-bold text-lg mb-4">Capabilities</h3>
                        <ul className="space-y-3">
                            {capabilities.map((cap, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                                    <CheckCircle2 className="w-5 h-5 text-brand-blue flex-none" />
                                    <span>{cap}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Outputs Widget */}
                    {outputs.length > 0 && (
                        <div className="bg-white p-6 rounded-xl border border-zinc-200">
                            <h3 className="font-bold text-lg mb-4">What You Get</h3>
                            <ul className="space-y-3">
                                {outputs.map((out, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-700">
                                        <ArrowRight className="w-4 h-4 text-zinc-400 flex-none" />
                                        <span>{out}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
