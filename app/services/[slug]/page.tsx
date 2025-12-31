import { getBySlug, getStaticParams } from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { ServiceFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Check, ClipboardList } from "lucide-react";

export async function generateStaticParams() {
    return getStaticParams("services");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<ServiceFM>("services", slug);
    return {
        title: `${item.frontmatter.title} - Nudge Services`,
        description: item.frontmatter.description,
    };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<ServiceFM>("services", slug);
    const { title, description, deliverables, process, faqs } = item.frontmatter;

    return (
        <>
            <Section className="bg-zinc-900 text-white">
                <div className="max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">{title}</h1>
                    <p className="text-xl text-zinc-300 leading-relaxed mb-8">{description}</p>
                    <Button variant="primary" className="bg-white text-zinc-900 hover:bg-zinc-100" href="/contact">
                        Inquire About this Service
                    </Button>
                </div>
            </Section>

            <div className="container mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8">
                    <div className="prose prose-zinc prose-lg max-w-none">
                        <MDXRemote source={item.mdx} components={mdxComponents} />
                    </div>

                    {/* Process */}
                    {process.length > 0 && (
                        <div className="mt-16 border-t border-zinc-100 pt-12">
                            <h2 className="text-2xl font-bold mb-8">Service Process</h2>
                            <ol className="relative border-l border-zinc-200 ml-3">
                                {process.map((step, i) => (
                                    <li key={i} className="mb-10 ml-6">
                                        <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-100 rounded-full -left-3 ring-8 ring-white">
                                            <span className="text-xs font-bold text-zinc-600">{i + 1}</span>
                                        </span>
                                        <h3 className="flex items-center mb-1 text-lg font-semibold text-zinc-900">{step}</h3>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}
                    {/* FAQs Section */}
                    {faqs.length > 0 && (
                        <div className="mt-16 border-t border-zinc-100 pt-12">
                            <h2 className="text-2xl font-bold mb-8">Common Questions</h2>
                            <div className="space-y-6">
                                {faqs.map((faq, i) => (
                                    <div key={i} className="bg-zinc-50 p-6 rounded-lg border border-zinc-100">
                                        <h3 className="font-bold text-base mb-2">{faq.q}</h3>
                                        <p className="text-zinc-600 text-sm">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-4 space-y-8">
                    {/* Deliverables Widget */}
                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <ClipboardList className="w-5 h-5 text-brand-blue" />
                            <h3 className="font-bold text-lg">Included Deliverables</h3>
                        </div>
                        <ul className="space-y-3">
                            {deliverables.map((del, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                                    <Check className="w-4 h-4 text-green-600 flex-none mt-0.5" />
                                    <span>{del}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}
