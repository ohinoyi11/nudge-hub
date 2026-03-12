"use client";

import { Button } from "@/components/ui/button";

export function ApplyButton({ applyUrl }: { applyUrl: string | null }) {
    const scrollToForm = () => {
        document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Button
            onClick={applyUrl ? () => window.open(applyUrl, "_blank") : scrollToForm}
            className="px-6 py-2.5 bg-brand-blue text-white font-medium rounded-md hover:bg-brand-blue/90 transition-colors shadow-sm"
        >
            Apply now
        </Button>
    );
}
