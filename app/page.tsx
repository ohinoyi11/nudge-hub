import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { getFeatured } from "@/lib/content/loaders";
import { DepartmentFM } from "@/lib/content/schema";
import { ArrowRight, FlaskConical, Clapperboard, Wrench, Palette, Search } from "lucide-react";

// Helper to map icon names to components
const ICONS: Record<string, any> = {
  flask: FlaskConical,
  film: Clapperboard,
  wrench: Wrench,
  palette: Palette,
  search: Search,
};

export default async function Home() {
  const departments = await getFeatured<DepartmentFM>("departments", 5);

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center py-24 md:py-32 text-center overflow-hidden border-b border-zinc-100">
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mx-auto text-balance">
            Turning Ideas Into <span className="text-brand-blue">Impact</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[700px] text-lg text-zinc-600 md:text-xl text-balance">
            Nudge Innovation Hub de-risks innovation for startups, corporations, and development partners through R&D, venture building, and creative support.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" href="/contact">
              Work With Us
            </Button>
            <Button variant="outline" size="lg" href="/services">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <Section className="bg-zinc-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Our Departments</h2>
          <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
            Specialized units working together to take concepts from zero to scale.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {departments.map(({ slug, frontmatter }) => {
            const Icon = frontmatter.icon ? ICONS[frontmatter.icon] : FlaskConical;
            return (
              <Card key={slug} className="flex flex-col h-full hover:shadow-md transition-shadow">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <h3 className="text-xl font-bold mb-2">{frontmatter.title}</h3>
                <p className="text-zinc-600 flex-1 mb-6 text-sm leading-relaxed">
                  {frontmatter.description}
                </p>
                <Link
                  href={`/departments/${slug}`}
                  className="inline-flex items-center text-sm font-medium text-brand-blue hover:underline underline-offset-4 mt-auto"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="border-t border-zinc-100">
        <div className="rounded-3xl bg-zinc-900 px-6 py-16 md:px-12 md:py-24 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl max-w-2xl mx-auto">
            Ready to de-risk your next big idea?
          </h2>
          <p className="mt-6 text-lg text-zinc-300 max-w-xl mx-auto">
            Whether you need R&D, full product build, or creative direction, our teams are ready to help.
          </p>
          <div className="mt-10">
            <Button variant="primary" size="lg" className="bg-white text-zinc-900 hover:bg-zinc-100" href="/contact">
              Contact Us Today
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
