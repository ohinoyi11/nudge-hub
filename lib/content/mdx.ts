import { serialize } from "next-mdx-remote/serialize";

// Keep MDX options minimal for speed.
// You can later add remark/rehype plugins (slug, autolink headings, etc.)
export async function compileMdx(source: string) {
    const mdxSource = await serialize(source, {
        mdxOptions: {
            development: process.env.NODE_ENV === "development",
        },
        parseFrontmatter: false,
    });

    return mdxSource;
}
