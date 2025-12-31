import { getBySlug, getStaticParams } from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { InsightFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Calendar, User, Tag } from "lucide-react";

export async function generateStaticParams() {
    return getStaticParams("insights");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<InsightFM>("insights", slug);
    return {
        title: item.frontmatter.title,
        description: item.frontmatter.description,
    };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<InsightFM>("insights", slug);
    const { title, description, publishedAt, author, tags } = item.frontmatter;

    return (
        <>
            <Section className="pb-8 bg-zinc-50 border-b border-zinc-200">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-4 text-sm text-zinc-600 mb-6">
                        {publishedAt && (
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {publishedAt}
                            </div>
                        )}
                        <div className="flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            {author}
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight max-w-4xl mx-auto">{title}</h1>
                    <p className="text-xl text-zinc-600 leading-relaxed">{description}</p>
                </div>
            </Section>

            <div className="container mx-auto max-w-3xl px-4 md:px-6 py-12 md:py-16">
                <div className="prose prose-zinc prose-lg max-w-none">
                    <MDXRemote source={item.mdx} components={mdxComponents} />
                </div>

                {tags && tags.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-zinc-200 flex flex-wrap gap-2">
                        <Tag className="w-4 h-4 text-zinc-400 mt-1" />
                        {tags.map((tag) => (
                            <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-100 text-xs font-medium text-zinc-700">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
