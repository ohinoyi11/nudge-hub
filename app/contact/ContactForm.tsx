"use client";

import { Button } from "@/components/ui/button";

export function ContactForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        const mailtoLink = `mailto:info@thenudgehub.com?subject=${encodeURIComponent(
            subject ? String(subject) : "General Inquiry"
        )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        window.location.href = mailtoLink;
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-900">Name</label>
                    <input type="text" id="name" name="name" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-zinc-900">Email</label>
                    <input type="email" id="email" name="email" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="john@example.com" required />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-zinc-900">Subject</label>
                <select id="subject" name="subject" className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" required>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Work with Lab">Work with Lab</option>
                    <option value="Work with Studio">Work with Studio</option>
                    <option value="Work with Solutions">Work with Solutions</option>
                    <option value="Careers">Careers</option>
                </select>
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-900">Message</label>
                <textarea id="message" name="message" className="flex min-h-[120px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue" placeholder="How can we help you?" required></textarea>
            </div>

            <Button type="submit" className="w-full">Open email draft</Button>
        </form>
    );
}
