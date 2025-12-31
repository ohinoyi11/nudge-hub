import Link from "next/link";
import Image from "next/image";
import { getAll } from "@/lib/content/loaders";
import { WorkFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";

export const metadata = {
    title: "Our Work - Nudge Innovation Hub",
    description: "Case studies and success stories from across our departments.",
};

export default async function WorkIndex() {
    const workItems = await getAll<WorkFM>("work");

    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Selected Work</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-3xl">
                    Real world impact driven by innovation and creativity.
                </p>
            </Section>

            <Section>
                <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                    {workItems.map(({ slug, frontmatter }) => (
                        <Link key={slug} href={`/work/${slug}`} className="group block">
                            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-zinc-100 border border-zinc-200 mb-4">
                                {/* Placeholder image logic - in prod use Next Image with blurhash */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={frontmatter.coverImage}
                                    alt={frontmatter.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-medium text-brand-blue uppercase tracking-wider">
                                    {frontmatter.department} • {frontmatter.industry}
                                </div>
                                <h2 className="text-xl font-bold group-hover:text-brand-blue transition-colors">
                                    {frontmatter.title}
                                </h2>
                                <p className="text-zinc-600 line-clamp-2 text-sm leading-relaxed">
                                    {frontmatter.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </Section>
        </>
    );
}
