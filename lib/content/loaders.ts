import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

import type { ContentType } from "./types";
import { schemaFor } from "./schema";
import { compileMdx } from "./mdx";

// Root content folder: /content
const CONTENT_ROOT = path.join(process.cwd(), "content");

function folderFor(type: ContentType) {
    return path.join(CONTENT_ROOT, type);
}

export type ContentItem<TFrontmatter> = {
    slug: string;
    frontmatter: TFrontmatter;
    mdx: Awaited<ReturnType<typeof compileMdx>>;
};

export type ContentListItem<TFrontmatter> = {
    slug: string;
    frontmatter: TFrontmatter;
};

// Utils
async function fileExists(filePath: string) {
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
}

function slugFromFilename(filename: string) {
    return filename.replace(/\.mdx?$/, "");
}

async function readRawFile(type: ContentType, slug: string) {
    const dir = folderFor(type);

    const mdxPath = path.join(dir, `${slug}.mdx`);
    const mdPath = path.join(dir, `${slug}.md`);

    if (await fileExists(mdxPath)) return fs.readFile(mdxPath, "utf8");
    if (await fileExists(mdPath)) return fs.readFile(mdPath, "utf8");

    throw new Error(`Content not found: ${type}/${slug} (.mdx or .md)`);
}

async function listFiles(type: ContentType) {
    const dir = folderFor(type);
    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        return entries
            .filter((e) => e.isFile() && (e.name.endsWith(".mdx") || e.name.endsWith(".md")))
            .map((e) => e.name);
    } catch (error) {
        // Return empty list if directory doesn't exist yet
        return [];
    }
}

/**
 * getBySlug(type, slug)
 * Loads MDX/MD from /content/{type}/{slug}.mdx
 * Parses frontmatter, validates with zod schema, compiles MDX.
 */
export const getBySlug = cache(async <TFrontmatter>(type: ContentType, slug: string) => {
    const raw = await readRawFile(type, slug);
    const parsed = matter(raw);

    const schema = schemaFor(type);
    const frontmatter = schema.parse(parsed.data) as TFrontmatter;
    const mdx = await compileMdx(parsed.content);

    const item: ContentItem<TFrontmatter> = { slug, frontmatter, mdx };
    return item;
});

/**
 * getAll(type)
 * Lists all content in /content/{type} and returns list items (no MDX compile).
 * Used for index pages and navigation.
 */
export const getAll = cache(async <TFrontmatter>(type: ContentType) => {
    const files = await listFiles(type);
    const schema = schemaFor(type);

    const items: ContentListItem<TFrontmatter>[] = [];

    for (const filename of files) {
        const slug = slugFromFilename(filename);
        const raw = await readRawFile(type, slug);
        const parsed = matter(raw);
        const frontmatter = schema.parse(parsed.data) as TFrontmatter;
        items.push({ slug, frontmatter });
    }

    // Default sort:
    // - If publishedAt exists, sort desc
    // - else sort by title asc
    items.sort((a, b) => {
        const ap = (a.frontmatter as any).publishedAt as string | undefined;
        const bp = (b.frontmatter as any).publishedAt as string | undefined;

        if (ap && bp) return bp.localeCompare(ap);
        if (ap && !bp) return -1;
        if (!ap && bp) return 1;

        const at = (a.frontmatter as any).title as string;
        const bt = (b.frontmatter as any).title as string;
        return at.localeCompare(bt);
    });

    return items;
});

/**
 * getFeatured(type, limit?)
 */
export const getFeatured = cache(async <TFrontmatter>(type: ContentType, limit = 3) => {
    const all = await getAll<TFrontmatter>(type);
    const featured = all.filter((i) => Boolean((i.frontmatter as any).featured));
    return featured.slice(0, limit);
});

/**
 * getTags(type)
 */
export const getTags = cache(async (type: ContentType) => {
    const all = await getAll<any>(type);
    const tagSet = new Set<string>();
    for (const item of all) {
        const tags: string[] = item.frontmatter.tags ?? [];
        tags.forEach((t) => tagSet.add(t));
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
});

/**
 * Work filtering helper.
 * For /work page filters: department + industry
 */
export type WorkFilters = {
    department?: string; // lab|studio|solutions|creativity|research
    industry?: string;
};

export const getFilteredWork = cache(async (filters: WorkFilters) => {
    const all = await getAll<any>("work");
    return all.filter((i) => {
        const deptOk = filters.department ? i.frontmatter.department === filters.department : true;
        const industryOk = filters.industry ? i.frontmatter.industry === filters.industry : true;
        return deptOk && industryOk;
    });
});

/**
 * generateStaticParams helper for dynamic routes.
 * Usage:
 * export async function generateStaticParams() {
 *   return await getStaticParams("departments");
 * }
 */
export const getStaticParams = cache(async (type: ContentType) => {
    const all = await getAll<any>(type);
    return all.map((i) => ({ slug: i.slug }));
});
