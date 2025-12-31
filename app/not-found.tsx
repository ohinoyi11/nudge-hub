import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex h-[60vh] flex-col items-center justify-center text-center px-4">
            <h2 className="text-4xl font-bold tracking-tight mb-4">404 - Page Not Found</h2>
            <p className="text-zinc-600 mb-8 max-w-md">
                The page you are looking for does not exist or has been moved.
            </p>
            <Link href="/">
                <Button>Return Home</Button>
            </Link>
        </div>
    );
}
