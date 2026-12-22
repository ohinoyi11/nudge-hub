import Link from "next/link";
import { ArrowRight, FlaskConical, Clapperboard, Wrench, Palette, Search } from "lucide-react";
import { getAll } from "@/lib/content/loaders";
import { DepartmentFM } from "@/lib/content/schema";
import type { IconKey } from "@/lib/content/types";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/shared/section";

const ICONS: Record<IconKey, LucideIcon> = {
    flask: FlaskConical,
    film: Clapperboard,
    wrench: Wrench,
    palette: Palette,
    search: Search,
};

export const metadata = {
    title: "Departments - Nudge Innovation Hub",
    description: "Specialized units working together to de-risk innovation.",
};

export default async function DepartmentsIndex() {
    const departments = await getAll<DepartmentFM>("departments");

    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Our Departments</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-3xl">
                    Five specialized labs working in concert to take your idea from concept to scale.
                </p>
            </Section>

            <Section>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {departments.map(({ slug, frontmatter }) => {
                        const Icon = frontmatter.icon ? ICONS[frontmatter.icon] : FlaskConical;
                        return (
                            <Card key={slug} className="flex flex-col h-full hover:shadow-lg transition-all group">
                                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue group-hover:bg-brand-blue/90 group-hover:text-white transition-colors">
                                    {Icon && <Icon className="h-7 w-7" />}
                                </div>

                                <h2 className="text-2xl font-bold mb-3">{frontmatter.title}</h2>
                                <p className="text-zinc-600 flex-1 mb-8 leading-relaxed">
                                    {frontmatter.description}
                                </p>

                                <div className="space-y-4 mb-8">
                                    <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Highlights</h4>
                                    <ul className="space-y-2">
                                        {frontmatter.highlights.slice(0, 3).map((item, i) => (
                                            <li key={i} className="text-sm text-zinc-700 flex items-start gap-2">
                                                <span className="block h-1.5 w-1.5 mt-1.5 rounded-full bg-brand-blue/40" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    href={`/departments/${slug}`}
                                    className="inline-flex items-center font-medium text-brand-blue hover:underline underline-offset-4 mt-auto"
                                >
                                    View Department <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Card>
                        );
                    })}
                </div>
            </Section>
        </>
    );
}
