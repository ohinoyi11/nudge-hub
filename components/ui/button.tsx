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
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 disabled:opacity-50 disabled:pointer-events-none rounded-lg active:scale-95";

    const variants = {
        primary: "bg-brand-blue text-white hover:bg-blue-700 hover:shadow-lg shadow-brand-blue/20",
        secondary: "bg-white text-brand-black hover:bg-zinc-50 border border-zinc-200",
        outline: "border-2 border-brand-blue text-brand-blue hover:bg-brand-blue/10 bg-transparent",
        ghost: "bg-transparent hover:bg-zinc-100 text-brand-black",
    };

    const sizes = {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-8 text-base",
        lg: "h-14 px-10 text-lg",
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
