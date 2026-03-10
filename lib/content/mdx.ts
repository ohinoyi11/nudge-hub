export async function compileMdx(source: string) {
    // next-mdx-remote/rsc requires the raw string source, not a serialized object.
    return source;
}
