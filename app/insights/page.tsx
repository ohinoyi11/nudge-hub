import Link from "next/link";
import { getAll } from "@/lib/content/loaders";
import { InsightFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export const metadata = {
    title: "Insights - Nudge Innovation Hub",
    description: "Thinking, research, and stories from our team.",
};

export default async function InsightsIndex() {
    const posts = await getAll<InsightFM>("insights");

    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Insights</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-3xl">
                    Perspectives on innovation, venture building, and the creative economy.
                </p>
            </Section>

            <Section>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map(({ slug, frontmatter }) => (
                        <Card key={slug} className="flex flex-col h-full hover:shadow-lg transition-all p-0 overflow-hidden">
                            <div className="p-6 flex flex-col h-full">
                                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-3">
                                    <Calendar className="w-3 h-3" />
                                    {frontmatter.publishedAt || "Recently Published"}
                                    {frontmatter.tags && frontmatter.tags.length > 0 && (
                                        <>
                                            <span className="text-zinc-300">•</span>
                                            <span className="text-brand-blue">{frontmatter.tags[0]}</span>
                                        </>
                                    )}
                                </div>
                                <Link href={`/insights/${slug}`} className="block mb-3">
                                    <h2 className="text-xl font-bold hover:text-brand-blue transition-colors">
                                        {frontmatter.title}
                                    </h2>
                                </Link>
                                <p className="text-zinc-600 text-sm leading-relaxed mb-6 flex-1">
                                    {frontmatter.description}
                                </p>
                                <div className="flex items-center gap-2 text-xs font-medium text-zinc-900 mt-auto pt-4 border-t border-zinc-100">
                                    <span>By {frontmatter.author}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>
        </>
    );
}
