import { getBySlug, getStaticParams } from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { CareerFM } from "@/lib/content/schema";
import { Section } from "@/components/shared/section";
import { MapPin, Clock, Briefcase } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ApplicationForm } from "@/components/careers/application-form";
import { ApplyButton } from "@/components/careers/apply-button";

export async function generateStaticParams() {
    return getStaticParams("careers");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<CareerFM>("careers", slug);
    return {
        title: `${item.frontmatter.title} - Careers - Nudge Innovation Hub`,
        description: item.frontmatter.description,
    };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getBySlug<CareerFM>("careers", slug);
    const { title, description, location, type, applyUrl = null, status } = item.frontmatter;

    return (
        <div className="bg-zinc-50 min-h-screen py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">

                    {/* Left Column: Main Content (75%) */}
                    <div className="lg:col-span-3 space-y-8">

                        {/* Job Header & Description Card */}
                        <Card className="p-8 md:p-12 border-0 shadow-sm rounded-xl bg-white overflow-hidden">
                            <div className="mb-10">
                                <h1 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
                                    {title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-zinc-600 mb-8 w-full border-b border-zinc-100 pb-8">
                                    {location && (
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-zinc-400" />
                                            <span>{location}</span>
                                        </div>
                                    )}
                                    {type && (
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-zinc-400" />
                                            <span>{type}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-zinc-400" />
                                        <span>{slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
                                    </div>
                                </div>

                                {status === "closed" ? (
                                    <div className="flex items-center justify-between flex-wrap gap-4 bg-zinc-50/50 p-4 rounded-lg border border-zinc-200 mb-10">
                                        <p className="text-zinc-600 font-medium">This position is no longer accepting applications.</p>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between flex-wrap gap-4 bg-zinc-50/50 p-4 rounded-lg border border-zinc-100 mb-10">
                                        <p className="text-zinc-600">Interested in this role?</p>
                                        <ApplyButton applyUrl={applyUrl} />
                                    </div>
                                )}
                            </div>

                            <div className="prose prose-zinc prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-brand-blue prose-a:no-underline hover:prose-a:underline">
                                <MDXRemote source={item.mdx} components={mdxComponents} />
                            </div>
                        </Card>

                        {/* Application Form Card */}
                        {/* {status !== "closed" && applyUrl && (
                            <Card id="apply-form" className="p-8 md:p-12 border-0 shadow-sm rounded-xl bg-white scroll-mt-24">
                                <div className="mb-8 border-b border-zinc-100 pb-6">
                                    <h3 className="text-2xl font-bold text-zinc-900 mb-2">Apply for this position</h3>
                                    <p className="text-zinc-600">
                                        Please fill out the form below to apply for the {title} role.
                                    </p>
                                </div>
                                <ApplicationForm jobTitle={title} />
                            </Card>
                        )} */}
                    </div>

                    {/* Right Column: Sidebar (25%) */}
                    <div className="lg:col-span-1">
                        <Card className="p-6 sticky top-24 border-0 shadow-sm rounded-xl bg-white flex flex-col items-center text-center">
                            {/* Logo */}
                            <div className="w-20 h-20 mb-6 flex items-center justify-center">
                                <Image src="/brands/logo-square-black.jpg" alt="Nudge Hub Logo" width={80} height={80} className="rounded-lg object-contain shadow-sm" />
                            </div>

                            <h3 className="font-bold text-lg text-zinc-900 mb-3">Nudge Innovation Hub</h3>
                            <p className="text-sm text-zinc-600 mb-6 leading-relaxed">
                                Guiding transformation through innovation. We partner with visionaries to build and scale ventures.
                            </p>

                            <a
                                href="/"
                                className="text-sm font-medium text-brand-blue hover:text-brand-blue/80 transition-colors flex items-center gap-1"
                            >
                                Visit website
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </a>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}
