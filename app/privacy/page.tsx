import { Section } from "@/components/shared/section";

export default function PrivacyPage() {
    return (
        <Section className="py-20">
            <div className="prose prose-zinc mx-auto max-w-3xl">
                <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
                <p className="text-zinc-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

                <h2>1. Information We Collect</h2>
                <p>We collect information you provide directly to us when you fill out forms, apply for jobs, or communicate with us. This may include your name, email address, phone number, resume, and any other information you choose to provide.</p>

                <h2>2. How We Use Your Information</h2>
                <p>We use the information we collect to communicate with you, process job applications, provide our services, and improve our website and offerings. We do not sell your personal information to third parties.</p>

                <h2>3. Data Retention and Security</h2>
                <p>We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. We retain your information only as long as necessary for the purposes outlined in this policy.</p>

                <h2>4. Your Rights</h2>
                <p>Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete your data. To exercise these rights, please contact us.</p>

                <h2>5. Changes to This Policy</h2>
                <p>We may change this privacy policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy.</p>

                <h2>6. Contact Us</h2>
                <p>If you have any questions about this privacy policy, please contact us at <a href="mailto:info@thenudgehub.com">info@thenudgehub.com</a>.</p>
            </div>
        </Section>
    );
}
