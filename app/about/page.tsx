import { Section } from "@/components/shared/section";

export const metadata = {
    title: "About Us - Nudge Innovation Hub",
    description: "Our mission, vision, and team.",
};

export default function AboutPage() {
    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200 text-center">
                <h1 className="text-4xl font-bold tracking-tight mb-6">About Nudge Innovation Hub</h1>
                <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
                    We are an ecosystem builder dedicated to de-risking innovation and empowering the next generation of African ventures and creators.
                </p>
            </Section>

            <Section>
                <div className="prose prose-zinc prose-lg mx-auto">
                    <h2>Our Mission</h2>
                    <p>To provide the infrastructure, expertise, and networks necessary to turn disparate ideas into sustainable impact.</p>

                    <h2>Who We Are</h2>
                    <p>Nudge Innovation Hub is more than just a co-working space—it&apos;s a venture studio, an R&amp;D lab, and a creative production house all in one.</p>

                    <h3>Our Approach</h3>
                    <ul>
                        <li><strong>De-risk First:</strong> We prioritize validation over build.</li>
                        <li><strong>Systems Thinking:</strong> We look at the whole picture, not just the product.</li>
                        <li><strong>Community Led:</strong> We build with, not just for, our users.</li>
                    </ul>
                </div>
            </Section>
        </>
    );
}
