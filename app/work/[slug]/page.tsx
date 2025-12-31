import { getBySlug, getStaticParams } from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { WorkFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Badge } from "lucide-react";

export async function generateStaticParams() {
    return getStaticParams("work");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<WorkFM>("work", slug);
    return {
        title: `${item.frontmatter.title} - Case Study`,
        description: item.frontmatter.description,
    };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<WorkFM>("work", slug);
    const { title, description, client, industry, services, results, coverImage } = item.frontmatter;

    return (
        <>
            <Section className="pb-8">
                <div className="mb-8 text-sm font-medium text-brand-blue uppercase tracking-wider">
                    {item.frontmatter.department} / {industry}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-4xl mb-6">{title}</h1>
                <p className="text-xl text-zinc-600 max-w-2xl leading-relaxed">{description}</p>
            </Section>

            {/* Cover Image */}
            <div className="container px-4 md:px-6 mx-auto max-w-7xl mb-16">
                <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={coverImage} alt={title} className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="container mx-auto max-w-7xl px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
                {/* Metadata Sidebar */}
                <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">Client</h3>
                        <p className="text-zinc-600">{client}</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">Services Used</h3>
                        <ul className="space-y-1 text-zinc-600">
                            {services.map((s) => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-9 order-1 lg:order-2">
                    <div className="prose prose-zinc prose-lg max-w-none">
                        <MDXRemote source={item.mdx} components={mdxComponents} />
                    </div>

                    {/* Results Section */}
                    {results.length > 0 && (
                        <div className="mt-16 bg-zinc-900 text-white p-8 md:p-12 rounded-2xl">
                            <h2 className="text-2xl font-bold mb-8">Key Results</h2>
                            <div className="grid gap-8 sm:grid-cols-2">
                                {results.map((res, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="h-1 w-12 bg-brand-blue mt-3 rounded-full flex-none" />
                                        <p className="text-lg font-medium text-zinc-200">{res}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
