import Link from "next/link";
import { getAll } from "@/lib/content/loaders";
import { CareerFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, ArrowRight } from "lucide-react";

export const metadata = {
    title: "Careers - Nudge Innovation Hub",
    description: "Join our team and build the future of innovation.",
};

export default async function CareersPage() {
    const jobs = await getAll<CareerFM>("careers");

    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Careers</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-3xl">
                    We&apos;re always looking for talented folks to join our team.
                    Explore our open positions below.
                </p>
            </Section>

            <Section>
                <div className="flex flex-col gap-4 max-w-4xl mx-auto">
                    {jobs.length > 0 ? (
                        jobs.map(({ slug, frontmatter }) => (
                            <Link href={`/careers/${slug}`} key={slug}>
                                <Card className="p-6 md:p-8 hover:shadow-md transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer border-brand-blue/10 hover:border-brand-blue/30">
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold group-hover:text-brand-blue transition-colors mb-2">
                                            {frontmatter.title}
                                        </h2>
                                        <p className="text-zinc-600 mb-4 line-clamp-2">
                                            {frontmatter.description}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-sm font-medium text-zinc-500 items-center">
                                            {frontmatter.status === "closed" && (
                                                <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-zinc-100 text-zinc-700">
                                                    Closed
                                                </span>
                                            )}
                                            <div className="flex items-center gap-1.5">
                                                <MapPin className="w-4 h-4" />
                                                {frontmatter.location}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-4 h-4" />
                                                {frontmatter.type}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex items-center gap-2 text-brand-blue font-medium bg-brand-blue/5 px-4 py-2 rounded-full group-hover:bg-brand-blue/10 transition-colors shrink-0">
                                        View Role <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Card>
                            </Link>
                        ))
                    ) : (
                        <div className="text-center py-12 text-zinc-500 bg-zinc-50 rounded-2xl border border-zinc-100">
                            <p className="text-lg">No open positions at the moment.</p>
                            <p className="mt-2 text-sm text-zinc-400">Check back later or send an open application.</p>
                        </div>
                    )}
                </div>
            </Section>
        </>
    );
}
