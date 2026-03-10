"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ApplicationFormProps {
    jobTitle: string;
}

export function ApplicationForm({ jobTitle }: ApplicationFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate an API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="bg-brand-blue/5 border border-brand-blue/20 p-6 rounded-lg text-center">
                <h4 className="text-xl font-semibold text-brand-blue mb-2">Application Received!</h4>
                <p className="text-zinc-600">
                    Thank you for applying for the {jobTitle} position. We&apos;ve received your application and will be in touch shortly.
                </p>
                <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => setIsSubmitted(false)}
                >
                    Submit Another Application
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-zinc-900">First Name *</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Jane"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-zinc-900">Last Name *</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Doe"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-900">Email Address *</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="jane@example.com"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-zinc-900">Phone Number</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="+1 (555) 000-0000"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="portfolio" className="text-sm font-medium text-zinc-900">LinkedIn / Portfolio URL</label>
                <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="https://linkedin.com/in/janedoe"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="resume" className="text-sm font-medium text-zinc-900">Resume / CV *</label>
                <input
                    type="file"
                    id="resume"
                    name="resume"
                    required
                    accept=".pdf,.doc,.docx"
                    className="w-full flex h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                />
                <p className="text-xs text-zinc-500">Accepted formats: PDF, DOC, DOCX. Max size: 5MB.</p>
            </div>

            <div className="space-y-2">
                <label htmlFor="coverLetter" className="text-sm font-medium text-zinc-900">Cover Letter (Optional)</label>
                <textarea
                    id="coverLetter"
                    name="coverLetter"
                    rows={4}
                    className="w-full flex min-h-[80px] rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Tell us why you're a great fit for this role..."
                />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : `Apply for ${jobTitle} Role`}
            </Button>
            <p className="text-xs text-center text-zinc-500 mt-4">
                By submitting this application, you agree to our <Link href="/privacy" className="underline hover:text-brand-blue">Privacy Policy</Link> regarding the processing of your personal data.
            </p>
        </form>
    );
}
