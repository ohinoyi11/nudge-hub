import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, MapPin } from "lucide-react";

export const metadata = {
    title: "Contact Us - Nudge Innovation Hub",
    description: "Get in touch with our team.",
};

export default function ContactPage() {
    return (
        <>
            <Section className="bg-zinc-50 border-b border-zinc-200">
                <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                <p className="mt-4 text-xl text-zinc-600 max-w-2xl">
                    Have a project in mind or want to learn more about our work? We'd love to hear from you.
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
                                    <a href="mailto:hello@nudgehub.example" className="text-brand-blue hover:underline">hello@nudgehub.example</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-none h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900">WhatsApp</h3>
                                    <a href="https://wa.me/2348000000000" className="text-brand-blue hover:underline">+234 800 000 0000</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex-none h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900">Office</h3>
                                    <p className="text-zinc-600">
                                        123 Innovation Drive,<br />
                                        Tech City, Gombe, Nigeria
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-zinc-900">Name</label>
                                    <input type="text" id="name" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-zinc-900">Email</label>
                                    <input type="email" id="email" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="john@example.com" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-zinc-900">Subject</label>
                                <select id="subject" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue">
                                    <option>General Inquiry</option>
                                    <option>Work with Lab</option>
                                    <option>Work with Studio</option>
                                    <option>Work with Solutions</option>
                                    <option>Careers</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-zinc-900">Message</label>
                                <textarea id="message" className="flex min-h-[120px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="How can we help you?"></textarea>
                            </div>

                            <Button type="submit" className="w-full">Send Message</Button>
                        </form>
                    </div>
                </div>
            </Section>
        </>
    );
}
