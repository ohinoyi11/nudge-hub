import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export const mdxComponents = {
    a: ({ href = "", children }: ComponentPropsWithoutRef<"a">) => {
        const isExternal = href.startsWith("http");
        if (isExternal) {
            return (
                <a href={href} target="_blank" rel="noreferrer" className="text-blue-600 underline underline-offset-4 hover:text-blue-800">
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} className="text-blue-600 underline underline-offset-4 hover:text-blue-800">
                {children}
            </Link>
        );
    },
    img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => {
        // Use Next.js Image if we can, but fall back to img for external/untyped interactions if needed
        // Ideally we should use Image everywhere.
        if (!src) return null;
        return (
            <div className="my-8 rounded-lg overflow-hidden border border-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt || ""} className="w-full h-auto object-cover" />
            </div>
        )
    }
};
