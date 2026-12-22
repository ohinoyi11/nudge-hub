import { Section } from "@/components/shared/section";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, MapPin } from "lucide-react";
import { ContactForm } from "./ContactForm";

export const metadata = {
    title: "Contact Us - Nudge Innovation Hub",
    description: "Get in touch with our team.",
};

export default function ContactPage() {
    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <Link
                    href="/"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-zinc-950"
                >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Back to Home
                </Link>
                <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-2xl">
                    Have a project in mind or want to learn more about our work? We&apos;d love to hear from you.
                </p>
            </Section>

            <Section>
                <div className="grid gap-12 lg:grid-cols-2">
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                        <p className="text-zinc-600 mb-8 leading-relaxed">
                            Fill out the form or reach out directly via email or WhatsApp. Our team typically responds within 24-48 hours.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex-none h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900">Email</h3>
                                    <a href="mailto:info@thenudgehub.com" className="text-brand-blue hover:underline">info@thenudgehub.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-none h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900">WhatsApp</h3>
                                    <a href="https://wa.me/2348105008154" className="text-brand-blue hover:underline">+234 810 500 8154</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-none h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900">Office</h3>
                                    <p className="text-zinc-600">
                                        No. 3 Old Mile 3 Road, Beside Gombe International Hotel<br />
                                        Gombe, Gombe State, Nigeria
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
                        <ContactForm />
                    </div>
                </div>
            </Section>
        </>
    );
}
