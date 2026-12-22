"use client";

import { Button } from "@/components/ui/button";

export function ApplyButton({ applyUrl }: { applyUrl: string }) {
    const label = applyUrl.startsWith("mailto:")
        ? "Apply via email"
        : applyUrl.startsWith("https://tally.so/")
            ? "Apply via Tally"
            : "Apply externally";

    return (
        <Button
            onClick={() => window.open(applyUrl, "_blank")}
            className="px-6 py-2.5 bg-brand-blue text-white font-medium rounded-md hover:bg-brand-blue/90 transition-colors shadow-sm"
        >
            {label}
        </Button>
    );
}
