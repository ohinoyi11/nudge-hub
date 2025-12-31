import { cn } from "@/lib/utils";
import Link from "next/link";
import { MoveRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    withArrow?: boolean;
}

export function Button({
    className,
    variant = "primary",
    size = "md",
    href,
    withArrow,
    children,
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue/20 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-brand-blue text-white hover:bg-blue-700",
        secondary: "bg-zinc-100 text-zinc-900 hover:bg-zinc-200",
        outline: "border border-zinc-200 bg-transparent hover:bg-zinc-50 text-zinc-900",
        ghost: "bg-transparent hover:bg-zinc-100 text-zinc-900",
    };

    const sizes = {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-14 px-8 text-lg",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    const content = (
        <>
            {children}
            {withArrow && <MoveRight className="ml-2 h-4 w-4" />}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button className={classes} {...props}>
            {content}
        </button>
    );
}
