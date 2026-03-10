import { z } from "zod";
import type { ContentType, DepartmentKey, ServiceKey, IconKey } from "./types";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}/, "Expected ISO date like YYYY-MM-DD");

const CTA = z.object({
    label: z.string().min(1),
    href: z.string().min(1),
});

const BaseFrontmatter = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    featured: z.boolean().optional().default(false),
    tags: z.array(z.string().min(1)).optional().default([]),
    publishedAt: isoDate.optional(),
    updatedAt: isoDate.optional(),
});

export const DepartmentFrontmatter = BaseFrontmatter.extend({
    departmentKey: z.enum(["lab", "studio", "solutions", "creativity", "research"] satisfies DepartmentKey[]),
    icon: z.enum(["flask", "film", "wrench", "palette", "search"] satisfies IconKey[]).optional(),
    primaryCTA: CTA.optional(),
    secondaryCTA: CTA.optional(),
    highlights: z.array(z.string().min(1)).optional().default([]),
    capabilities: z.array(z.string().min(1)).optional().default([]),
    whoItsFor: z.array(z.string().min(1)).optional().default([]),
    process: z.array(z.string().min(1)).optional().default([]),
    outputs: z.array(z.string().min(1)).optional().default([]),
    faqs: z
        .array(
            z.object({
                q: z.string().min(1),
                a: z.string().min(1),
            })
        )
        .optional()
        .default([]),
});

export const ServiceFrontmatter = BaseFrontmatter.extend({
    serviceKey: z.enum(
        [
            "innovation-rd",
            "product-venture-development",
            "media-branding",
            "research-meal",
            "training-knowledge-products",
        ] satisfies ServiceKey[]
    ),
    timeline: z.string().optional(),
    deliverables: z.array(z.string().min(1)).optional().default([]),
    process: z.array(z.string().min(1)).optional().default([]),
    faqs: z
        .array(
            z.object({
                q: z.string().min(1),
                a: z.string().min(1),
            })
        )
        .optional()
        .default([]),
});

export const WorkFrontmatter = BaseFrontmatter.extend({
    client: z.string().optional().default("Client Name (Placeholder)"),
    industry: z.string().optional().default("Industry (Placeholder)"),
    department: z.enum(["lab", "studio", "solutions", "creativity", "research"] satisfies DepartmentKey[]),
    services: z.array(z.string().min(1)).optional().default([]),
    results: z.array(z.string().min(1)).optional().default([]),
    coverImage: z.string().optional().default("/images/placeholder-1.jpg"),
});

export const InsightFrontmatter = BaseFrontmatter.extend({
    author: z.string().optional().default("Nudge Team"),
    // readingTime can be computed; allow it if supplied:
    readingTime: z.number().int().positive().optional(),
});

export const CareerFrontmatter = BaseFrontmatter.extend({
    location: z.string().optional().default("Remote / Gombe (Placeholder)"),
    type: z.string().optional().default("Contract"),
    applyUrl: z.string().optional().default("mailto:hello@nudgehub.example"),
    status: z.enum(["open", "closed"]).optional().default("open"),
});

export const PublicationFrontmatter = BaseFrontmatter.extend({
    type: z.string().optional().default("Brief"),
    fileUrl: z.string().optional().default("/downloads/placeholder.pdf"),
});

export const EventFrontmatter = BaseFrontmatter.extend({
    date: isoDate,
    format: z.string().optional().default("Online"),
    registrationUrl: z.string().optional().default("https://example.com"),
});

export const LandingSectionFrontmatter = BaseFrontmatter.extend({
    // Generic fields for flexibility
    subtitle: z.string().optional(),
    items: z.array(z.object({
        title: z.string(),
        description: z.string().optional(),
        icon: z.string().optional(), // For principles
        link: z.string().optional(),
    })).optional().default([]),
    primaryCTA: CTA.optional(),
    secondaryCTA: CTA.optional(),
});

export type DepartmentFM = z.infer<typeof DepartmentFrontmatter>;
export type ServiceFM = z.infer<typeof ServiceFrontmatter>;
export type WorkFM = z.infer<typeof WorkFrontmatter>;
export type InsightFM = z.infer<typeof InsightFrontmatter>;
export type CareerFM = z.infer<typeof CareerFrontmatter>;
export type PublicationFM = z.infer<typeof PublicationFrontmatter>;
export type EventFM = z.infer<typeof EventFrontmatter>;
export type LandingSectionFM = z.infer<typeof LandingSectionFrontmatter>;

export function schemaFor(type: ContentType) {
    switch (type) {
        case "departments":
            return DepartmentFrontmatter;
        case "services":
            return ServiceFrontmatter;
        case "work":
            return WorkFrontmatter;
        case "insights":
            return InsightFrontmatter;
        case "careers":
            return CareerFrontmatter;
        case "publications":
            return PublicationFrontmatter;
        case "events":
            return EventFrontmatter;
        case "landing-sections":
            return LandingSectionFrontmatter;
        default: {
            // Exhaustive check
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const _never: never = type;
            return BaseFrontmatter;
        }
    }
}
