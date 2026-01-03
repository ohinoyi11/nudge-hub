import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { getFeatured } from "@/lib/content/loaders";
import { DepartmentFM, ServiceFM, InsightFM } from "@/lib/content/schema";
import { ArrowRight, FlaskConical, Clapperboard, Wrench, Palette, Search, Users, Target, Zap, Globe, Calendar } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";

const ICONS: Record<string, any> = {
  flask: FlaskConical,
  film: Clapperboard,
  wrench: Wrench,
  palette: Palette,
  search: Search,
};

const PARTNERS = [
  "Gates Foundation", "Mastercard Foundation", "Ford Foundation", "Lagos Business School", "Bank of Industry", "NITDA"
];

const PRINCIPLES = [
  {
    icon: Target,
    title: "Mission-Oriented",
    description: "We don't just innovate for novelty. We solve hard problems that matter to Africa's future."
  },
  {
    icon: Users,
    title: "Community-Led",
    description: "We build with, not just for. Our solutions are rooted in deep user understanding and co-creation."
  },
  {
    icon: Zap,
    title: "Action-First",
    description: "We believe in rapid prototyping and validation. We de-risk ideas by testing them in the real world."
  }
];

export default async function Home() {
  const departments = await getFeatured<DepartmentFM>("departments", 5);
  const services = await getFeatured<ServiceFM>("services", 3);
  const insights = await getFeatured<InsightFM>("insights", 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] pt-20 overflow-hidden bg-brand-black text-white">
        {/* Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-blue/40 blur-[120px] rounded-full opacity-50 pointer-events-none" />

        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
          <FadeIn>
            <h1 className="text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl text-balance leading-[0.9]">
              GUIDING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">TRANSFORMATION</span> <br />
              <span className="text-brand-blue">THROUGH INNOVATION</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 md:text-xl text-balance font-light">
              We provide the infrastructure, expertise, and networks necessary to turn disparate ideas into sustainable impact.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="mt-12 flex flex-col sm:flex-row gap-4">
            <Button size="lg" href="/contact" withArrow>
              Start Your Project
            </Button>
            <Button variant="outline" size="lg" href="/services">
              Explore Services
            </Button>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 animate-bounce text-zinc-500">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </div>
      </section>

      {/* Partners Strip */}
      <div className="bg-brand-black border-t border-white/10 py-10 overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto">
          <p className="text-center text-sm font-medium text-zinc-500 uppercase tracking-widest mb-6">Trusted By Innovative Organizations</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {PARTNERS.map(partner => (
              <span key={partner} className="text-xl font-bold text-white/80">{partner}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Guiding Principles */}
      <Section className="bg-zinc-50">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-black tracking-tight text-brand-black md:text-4xl mb-4">Our Guiding Principles</h2>
            <p className="text-zinc-500 text-lg">
              The core philosophy that drives how we think, build, and scale ventures across the continent.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm h-full flex flex-col items-center text-center">
                <div className="h-12 w-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue mb-6">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* The Ecosystem (Departments) */}
      <Section className="bg-white relative z-20 rounded-t-[3rem] -mt-12 border-t border-zinc-100 shadow-none pb-0">
        <div className="text-center mb-16">
          <FadeIn>
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-brand-blue uppercase bg-brand-blue/10 rounded-full">
              The Ecosystem
            </div>
            <h2 className="text-4xl font-black tracking-tight text-brand-black md:text-5xl">Our Departments</h2>
            <p className="mt-4 text-zinc-500 max-w-2xl mx-auto text-lg">
              Specialized units working together to take concepts from zero to scale.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-24">
          {departments.map(({ slug, frontmatter }, i) => {
            const Icon = frontmatter.icon ? ICONS[frontmatter.icon] : FlaskConical;
            return (
              <FadeIn key={slug} delay={i * 0.1} className="h-full">
                <Card className="flex flex-col h-full group cursor-pointer border-transparent bg-brand-slate/50 hover:bg-white hover:border-zinc-200">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-blue shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {Icon && <Icon className="h-7 w-7" />}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-brand-black group-hover:text-brand-blue transition-colors">{frontmatter.title}</h3>
                  <p className="text-zinc-500 flex-1 mb-6 text-base leading-relaxed">
                    {frontmatter.description}
                  </p>
                  <Link
                    href={`/departments/${slug}`}
                    className="inline-flex items-center text-sm font-bold text-brand-blue uppercase tracking-wider group-hover:underline underline-offset-4 mt-auto"
                  >
                    Explore Lab <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* Services Section */}
      <section className="py-24 bg-brand-black text-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <FadeIn>
              <h2 className="text-3xl font-black tracking-tight md:text-5xl">Impact Services</h2>
              <p className="mt-4 text-zinc-400 max-w-xl text-lg">
                Tailored support for governments, potential founders, and development organizations.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-brand-black" href="/services">
                View All Services
              </Button>
            </FadeIn>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <FadeIn key={service.slug} delay={i * 0.1}>
                <div className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-brand-blue hover:border-brand-blue transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 group-hover:text-white transition-opacity">
                    <Globe className="w-24 h-24 -mr-8 -mt-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 relative z-10">{service.frontmatter.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 group-hover:text-white/90 relative z-10">
                    {service.frontmatter.description.slice(0, 100)}...
                  </p>
                  <Link href={`/services/${service.slug}`} className="inline-flex items-center text-sm font-bold text-brand-blue group-hover:text-white transition-colors relative z-10">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Insights & Updates */}
      <Section>
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-brand-black mb-2">Programs & Insights</h2>
            <p className="text-zinc-500">Latest updates from the Nudge ecosystem.</p>
          </div>
          <Link href="/insights" className="text-brand-blue font-bold hover:underline mt-4 md:mt-0">View All Updates</Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Static Event Card */}
          <FadeIn>
            <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden bg-brand-blue text-white p-8 flex flex-col justify-end group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="absolute top-6 right-6 z-20 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Next Event
              </div>
              <div className="relative z-20">
                <div className="flex items-center gap-2 text-sm text-yellow-400 font-bold mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>Coming Soon</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Annual Innovation Summit</h3>
                <p className="text-white/80 text-sm mb-4">Join us for the largest gathering of innovators in the region.</p>
              </div>
            </div>
          </FadeIn>

          {/* Dynamic Insights */}
          {insights.slice(0, 2).map((post, i) => (
            <FadeIn key={post.slug} delay={0.1 + (i * 0.1)}>
              <Link href={`/insights/${post.slug}`} className="block h-full group">
                <div className="bg-white border border-zinc-100 rounded-2xl p-6 h-full flex flex-col hover:shadow-lg transition-shadow">
                  <div className="text-xs font-medium text-brand-blue mb-3 uppercase tracking-wider">
                    {post.frontmatter.tags?.[0] || 'Insight'}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-brand-blue transition-colors">
                    {post.frontmatter.title}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-4 flex-1">
                    {post.frontmatter.description}
                  </p>
                  <span className="text-xs font-medium text-zinc-400">
                    {post.frontmatter.publishedAt || 'Read Now'}
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-slate relative overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl font-black tracking-tighter text-brand-black md:text-6xl mb-8">
                Join the <span className="text-brand-blue">Movement</span>
              </h2>
              <p className="text-xl text-zinc-600 max-w-2xl mx-auto mb-10 font-light">
                Whether you are a startup looking for funding, a corporation seeking innovation, or a talent looking to join, there is a place for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg" href="/contact?type=partner" className="h-16 px-12 text-lg">
                  Partner With Us
                </Button>
                <Button variant="secondary" size="lg" href="/careers" className="h-16 px-12 text-lg">
                  Join Team
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
