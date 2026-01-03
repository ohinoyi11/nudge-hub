import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <div className={cn("rounded-2xl border border-zinc-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-brand-blue/5", className)}>
            {children}
        </div>
    );
}
