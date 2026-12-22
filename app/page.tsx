import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/fade-in";
import { Section } from "@/components/shared/section";

const HERO_METRICS = [
  { value: "66", label: "African languages", detail: "recorded and transcribed" },
  { value: "97", label: "DataCamp scholars", detail: "across six northeast states" },
  { value: "24", label: "Interns trained", detail: "in our 2025 programme" },
];

const SERVICES = [
  {
    number: "01",
    title: "Multilingual AI data operations",
    description:
      "We recruit, train and manage language teams to deliver speech and text data across African languages and beyond.",
    details: ["Audio collection", "Transcription & translation", "Annotation", "Audio quality control"],
    href: "/services",
    action: "Scope a data project",
  },
  {
    number: "02",
    title: "Product development",
    description:
      "We design and build digital products, internal tools and the data systems organisations run on.",
    details: ["Digital products & platforms", "Internal tooling & automation", "Data collection systems", "Hardware research"],
    href: "/services/product-venture-development",
    action: "Explore product development",
  },
  {
    number: "03",
    title: "Media production & technical services",
    description:
      "Video, photography, motion graphics, podcasts, branded content and full hybrid event production, delivered through Nudge Studio.",
    details: ["Video & photography", "Motion graphics", "Podcasts & branded content", "Hybrid event production"],
    href: "/services/media-branding",
    action: "Book the studio",
  },
  {
    number: "04",
    title: "Technology & AI consultancy",
    description:
      "We help leadership teams find the right opportunities for technology and AI in their work, then adopt the solutions that fit.",
    details: ["Technology strategy", "AI opportunity mapping", "Digital transformation", "Implementation guidance"],
    href: "/services/innovation-rd",
    action: "Discuss your project",
  },
  {
    number: "05",
    title: "Talent development & training",
    description:
      "Hands-on courses, bootcamps and paid trainings, plus our robotics lab, where learners and researchers build with real hardware.",
    details: ["Courses & bootcamps", "Corporate & team training", "Robotics lab", "Mentorship"],
    href: "/services/training-knowledge-products",
    action: "Find your training",
  },
  {
    number: "06",
    title: "Community & ecosystem programmes",
    description:
      "Community spotlights, membership programmes and partnerships that bring our wider ecosystem together.",
    details: ["Community spotlights", "Membership programmes", "Partner-run programmes"],
    href: "/contact",
    action: "Partner with us",
  },
];

const PROJECTS = [
  {
    category: "AI data · Speech collection",
    title: "Speech data in 66 African languages",
    description:
      "We recruited and trained speakers for an international AI data company, then ran speech collection and transcription across 66 African languages.",
    image: {
      src: "/images/reference-staging/ref-01.jpg",
      alt: "Interns at laptops around a shared table in Nudge Lab, with electronics components between them",
    },
    metrics: [
      { value: "66", label: "languages recorded and transcribed" },
      { value: "720", label: "hours of audio, approximately" },
      { value: "1,000+", label: "contributors" },
    ],
  },
  {
    category: "AI data · Quality control",
    title: "Audio quality control across 11 countries",
    description:
      "We recruited and oversaw language-specific review teams to run quality checks on recorded audio for a second AI data client.",
    metrics: [
      { value: "22", label: "languages completed and accepted" },
      { value: "11", label: "countries represented" },
    ],
  },
  {
    category: "Talent · With Nudge Initiative",
    title: "97 scholars across northeast Nigeria",
    description:
      "With Nudge Initiative and DataCamp, we opened premium DataCamp access to young people across six northeast states.",
    image: {
      src: "/images/reference-staging/ref-02.jpg",
      alt: "DataCamp scholars seated in a row listening during a meetup at the hub",
    },
    metrics: [
      { value: "97", label: "scholars enrolled" },
      { value: "6", label: "northeast states covered" },
      { value: "100", label: "funded places on offer, approximately" },
    ],
  },
];

const PRODUCTS = [
  {
    status: "In testing",
    name: "Lugha Voice",
    description:
      "A voice-data platform where Nigerian speakers record short clips and reviewers verify them to build speech datasets.",
  },
  {
    status: "In development",
    name: "Kitava",
    description:
      "A mobile app for Hausa speakers learning English and Arabic from their own books, with tap-to-explain vocabulary and spaced repetition.",
  },
  {
    status: "In development",
    name: "Baytosim",
    description:
      "An API platform that lets resellers, apps and agents vend mobile data in Nigeria.",
  },
  {
    status: "In testing",
    name: "Lugha Archive",
    description:
      "A tool for digitising books in low-resource African languages and publishing the checked text as citable datasets.",
  },
];

const PARTNERS = [
  {
    name: "AI data companies",
    description: "International clients for speech collection, transcription, translation and quality control.",
  },
  {
    name: "DataCamp",
    description: "Scholarship partner with Nudge Initiative.",
  },
  {
    name: "GDG Gombe",
    description: "Partner on Build with AI Gombe 2026.",
  },
  {
    name: "KSH Foundation",
    description: "Partner on the EveryGirl training programme.",
  },
];

const FOUNDERS = [
  {
    name: "Sulaiman Abubakar Salihu",
    role: "Co-founder & CEO",
    description: "Leads the hub, its partnerships and its client relationships.",
    src: "/images/reference-staging/ref-05.jpg",
  },
  {
    name: "Muhammad Zubairu Ahmad",
    role: "Co-founder & CTO",
    description: "Leads the Tech team, including hardware research at Nudge Lab.",
    src: "/images/reference-staging/ref-06.jpg",
  },
  {
    name: "Hadiya Usman",
    role: "Co-founder & COO",
    description: "Leads the Operations team.",
    src: "/images/reference-staging/ref-07.jpg",
  },
];

const PROGRAMMES = [
  {
    title: "Partner programmes",
    description:
      "17 people trained through EveryGirl 2.0, and 50 participants in hands-on AI work at Build with AI Gombe 2026.",
    action: "Partner on a programme",
  },
  {
    title: "Trainings & internships",
    description:
      "Our 2025 interns digital skills programme trained 24 interns between August and November.",
    action: "Ask about training",
  },
  {
    title: "Together We Nudge",
    description:
      "Our podcast from Nudge Studio, with two new episodes every month on technology, careers and people building in our community.",
    action: "Work with Nudge Studio",
  },
];

const GALLERY = [
  {
    src: "/images/reference-staging/ref-08.jpg",
    alt: "Interns at laptops around a shared table in Nudge Lab, with electronics components between them",
    caption: "Nudge Lab interns training",
  },
  {
    src: "/images/reference-staging/ref-09.jpg",
    alt: "An intern wires jumper cables into a breadboard",
    caption: "Building with hardware at Nudge Lab",
  },
  {
    src: "/images/reference-staging/ref-10.jpg",
    alt: "Interns work on laptops around a shared table during mobile app development training",
    caption: "Mobile app development training",
  },
  {
    src: "/images/reference-staging/ref-11.jpg",
    alt: "An intern works at a laptop with a notebook of handwritten notes open beside her",
    caption: "Learning through practice",
  },
  {
    src: "/images/reference-staging/ref-12.jpg",
    alt: "A phone on a tripod records two women seated in the studio",
    caption: "Nudge Studio interns training",
  },
  {
    src: "/images/reference-staging/ref-13.jpg",
    alt: "An intern frames a shot on a phone mounted on a tripod in Nudge Studio",
    caption: "Production at Nudge Studio",
  },
  {
    src: "/images/reference-staging/ref-14.jpg",
    alt: "DataCamp scholars seated in a row listening during a meetup at the hub",
    caption: "DataCamp scholars meetup",
  },
  {
    src: "/images/reference-staging/ref-15.jpg",
    alt: "A facilitator leads an EveryGirl 2.0 session in front of a projected talk on AI in healthcare",
    caption: "EveryGirl 2.0 training",
  },
  {
    src: "/images/reference-staging/ref-16.jpg",
    alt: "Six women stand together beside a Women Techmakers Gombe banner",
    caption: "Women Techmakers Gombe event",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-hub-black text-white">
        <Image
          src="/images/reference-staging/ref-03.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hub-black/95 via-hub-black/85 to-hub-black/50" />
        <div className="container relative z-10 mx-auto max-w-7xl px-4 py-32 md:px-6">
          <FadeIn>
            <p className="mb-5 text-sm font-semibold tracking-wide text-hub-white-muted md:text-base">
              Technology and innovation hub, Gombe, Nigeria
            </p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Not every Nigerian tech story starts in Lagos. Ours starts in Gombe.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
              Nudge Innovation Hub builds language data, digital products, media and talent from northeast Nigeria, for partners at home and abroad.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact" size="lg" withArrow>
                Start a project
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white hover:text-hub-black"
              >
                Explore what we do
              </Button>
            </div>
          </FadeIn>

          <div className="mt-16 grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-3">
            {HERO_METRICS.map((metric) => (
              <FadeIn key={metric.value}>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-hub-focus">{metric.value}</span>
                  <div>
                    <p className="font-semibold">{metric.label}</p>
                    <p className="mt-1 text-sm text-white/60">{metric.detail}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Section id="about" className="bg-hub-ivory">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-muted">Who we are</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-hub-black md:text-5xl">
              A technology and innovation hub in Gombe, Nigeria.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-hub-muted">
              Nudge Innovation Hub is a registered company (RC 8460575) based in Gombe, northeast Nigeria. We work as three teams: Media, based at Nudge Studio; Tech, which includes hardware research at Nudge Lab; and Operations.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-hub-muted">
              Our clients include international AI data companies. Our programme partners include DataCamp, GDG Gombe and KSH Foundation. We build with people rather than just for them.
            </p>
            <Link
              href="/departments"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-hub-black transition-colors hover:text-hub-muted"
            >
              Explore our departments <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { name: "Media", location: "Nudge Studio" },
              { name: "Tech", location: "Nudge Lab" },
              { name: "Operations", location: "Across the hub" },
            ].map((team, index) => (
              <FadeIn key={team.name} delay={index * 0.1}>
                <div className="h-full rounded-2xl border border-hub-black/10 bg-white p-6">
                  <span className="text-sm font-semibold text-hub-muted">0{index + 1}</span>
                  <h3 className="mt-8 text-xl font-bold text-hub-black">{team.name}</h3>
                  <p className="mt-2 text-sm text-hub-muted">{team.location}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      <section id="services" className="bg-hub-black py-20 text-white md:py-28">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <FadeIn>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-white-muted">What we do</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Six practices. One team.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/65">
                Whatever you bring us, a dataset, a product idea, a story to tell or a team to train, we take it from first conversation to finished work.
              </p>
            </FadeIn>
            <Button
              href="/services"
              variant="outline"
              className="w-fit border-white/30 text-white hover:bg-white hover:text-hub-black"
            >
              All services
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <FadeIn key={service.number}>
                <article className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.08] md:p-8">
                  <span className="text-sm font-semibold text-hub-focus">{service.number}</span>
                  <h3 className="mt-5 text-xl font-bold md:text-2xl">{service.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-white/65">{service.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-white/75">
                    {service.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-hub-white-muted transition-colors hover:text-white"
                  >
                    {service.action} <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Section id="work" className="bg-hub-ivory">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-muted">Selected projects</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-hub-black md:text-5xl">
              Selected projects, with the numbers.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-hub-muted">
              Three projects: what was needed, what we did, and the result in numbers.
            </p>
          </FadeIn>
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-hub-black hover:text-hub-muted">
            All our work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <FadeIn key={project.title}>
              <article className="h-full overflow-hidden rounded-2xl border border-hub-black/10 bg-white">
                {project.image && (
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 md:p-7">
                  <p className="text-sm font-semibold text-hub-muted">{project.category}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-hub-black">{project.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-hub-muted">{project.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-hub-black/10 pt-5">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-2xl font-bold text-hub-black">{metric.value}</dt>
                        <dd className="mt-1 text-xs leading-relaxed text-hub-muted">{metric.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
        <p className="mt-6 text-sm text-hub-muted">
          Client names are withheld where our contracts require it.
        </p>
      </Section>

      <Section id="products" className="bg-hub-black text-white">
        <div className="mb-12 max-w-3xl">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-white-muted">Built by our Tech team</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Products we are building.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/65">
              Alongside client work, our Tech team is building four products of its own. Two are in testing and two are in development.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PRODUCTS.map((product, index) => (
            <FadeIn key={product.name} delay={index * 0.05}>
              <article className="h-full rounded-2xl border border-white/15 bg-white/[0.04] p-6 md:p-8">
                <p className="text-sm font-semibold text-hub-focus">{product.status}</p>
                <h3 className="mt-4 text-2xl font-bold">{product.name}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{product.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="partners" className="bg-hub-ivory-muted">
        <div className="mb-10 max-w-3xl">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-muted">Who we work with</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-hub-black md:text-5xl">
              Clients and programme partners.
            </h2>
          </FadeIn>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNERS.map((partner) => (
            <FadeIn key={partner.name}>
              <article className="h-full rounded-2xl border border-hub-black/10 bg-white/70 p-6">
                <h3 className="text-lg font-bold text-hub-black">{partner.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-hub-muted">{partner.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="team" className="bg-hub-ivory">
        <div className="mb-12 max-w-3xl">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-muted">Founders</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-hub-black md:text-5xl">
              The founders leading the hub.
            </h2>
            <p className="mt-4 text-lg text-hub-muted">
              Nudge Innovation Hub is led by its three co-founders, who run our Media, Tech and Operations teams.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <FadeIn key={founder.name}>
              <article className="overflow-hidden rounded-2xl border border-hub-black/10 bg-white">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={founder.src}
                    alt={`Portrait of ${founder.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-hub-black">{founder.name}</h3>
                  <p className="mt-2 font-semibold text-hub-muted">{founder.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-hub-muted">{founder.description}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="programmes" className="bg-hub-ivory-muted">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-muted">Beyond client projects</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-hub-black md:text-5xl">
              Programmes that grow local talent.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-hub-muted">
              We work with partners and our community to grow the tech ecosystem in northeast Nigeria.
            </p>
          </FadeIn>
          <Link href="/insights" className="inline-flex items-center gap-2 font-semibold text-hub-black hover:text-hub-muted">
            News and updates <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PROGRAMMES.map((programme) => (
            <FadeIn key={programme.title}>
              <article className="flex h-full flex-col rounded-2xl border border-hub-black/10 bg-white p-6 md:p-8">
                <h3 className="text-xl font-bold text-hub-black">{programme.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-hub-muted">{programme.description}</p>
                <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-hub-black hover:text-hub-muted">
                  {programme.action} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>

      <section id="gallery" className="bg-hub-black py-20 text-white md:py-28">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-white-muted">Inside the hub</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">The work, in pictures.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((image, index) => (
              <FadeIn key={image.src} delay={(index % 3) * 0.05}>
                <figure className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex gap-3 px-4 py-3 text-sm text-white/75">
                    <span className="font-semibold text-hub-focus">{String(index + 1).padStart(2, "0")}</span>
                    {image.caption}
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-hub-ink py-20 text-white md:py-28">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <FadeIn>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-hub-white-muted">Work with us</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
                Tell us what you are working on.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
                Whether you need a language data team, a product built, a story told or a team trained, send us a short brief. We usually reply within 24 to 48 hours.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href="/contact" size="lg" withArrow>
                  Start a project
                </Button>
                <Button
                  href="/careers"
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white hover:text-hub-black"
                >
                  Join the team
                </Button>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 md:p-8">
                <h3 className="text-lg font-bold">Get in touch</h3>
                <div className="mt-6 space-y-5">
                  <a
                    href="mailto:info@thenudgehub.com"
                    className="flex items-center justify-between gap-4 text-white/75 transition-colors hover:text-white"
                  >
                    <span>info@thenudgehub.com</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </a>
                  <a
                    href="https://wa.me/2348105008154"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 text-white/75 transition-colors hover:text-white"
                  >
                    <span>WhatsApp +234 810 500 8154</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
