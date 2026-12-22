import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GalleryReel } from "@/components/home/gallery-reel";

const HERO_METRICS = [
  {
    value: "66",
    image: "/images/reference-staging/ref-01.jpg",
    description: "African languages recorded and transcribed in our AI data work, by more than 1,000 contributors.",
  },
  {
    value: "97",
    image: "/images/reference-staging/ref-02.jpg",
    description: "Scholars enrolled across six northeast states with Nudge Initiative and DataCamp.",
  },
  {
    value: "24",
    image: "/images/reference-staging/ref-03.jpg",
    imageClassName: "object-[78%_center]",
    description: "Interns trained hands-on in our 2025 programme, in the lab and the studio.",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Multilingual AI data operations",
    description:
      "We recruit, train and manage language teams to deliver speech and text data across African languages and beyond. So far: 66 languages recorded and transcribed, 12 translated and 9 annotated.",
    details: ["Audio collection", "Transcription & translation", "Annotation", "Audio quality control"],
    href: "/contact",
    action: "Scope a data project",
  },
  {
    number: "02",
    title: "Product development",
    description:
      "We design and build digital products, internal tools and the data systems organisations run on. We are also building four products of our own.",
    details: ["Digital products & platforms", "Internal tooling & automation", "Data collection systems", "Hardware research & prototyping"],
    href: "#products",
    action: "See our products",
  },
  {
    number: "03",
    title: "Media production & technical services",
    description:
      "Video, photography, motion graphics, podcasts, branded content and full hybrid event production, delivered through Nudge Studio.",
    details: ["Video & photography", "Motion graphics", "Podcasts & branded content", "Hybrid event production"],
    href: "/contact",
    action: "Book the studio",
  },
  {
    number: "04",
    title: "Technology & AI consultancy",
    description:
      "We help leadership teams find the right opportunities for technology and AI in their work, then adopt the solutions that fit.",
    details: ["Technology strategy", "AI opportunity mapping", "Digital transformation support", "Implementation guidance"],
    href: "/contact",
    action: "Discuss your project",
  },
  {
    number: "05",
    title: "Talent development & training",
    description:
      "Hands-on courses, bootcamps and paid trainings, plus our robotics lab, where learners and researchers build with real hardware through Nudge Lab.",
    details: ["Courses & bootcamps", "Corporate & team training", "Robotics lab training & research", "Mentorship"],
    href: "/contact",
    action: "Find your training",
  },
  {
    number: "06",
    title: "Community & ecosystem programmes",
    description:
      "Community spotlights, membership programmes and partnerships that bring our wider ecosystem together, run by us or built with partners.",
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
      "An international AI data company needed recorded and transcribed speech in 66 African languages, most of them spoken in northern Nigeria. We recruited and trained 10 to 15 speakers for each language and ran collection and transcription.",
    highlight:
      "The client recognised us as its first regional team to submit completed languages, and its largest contributor.",
    date: "From October 2024",
    metrics: [
      { value: "66", label: "Languages recorded and transcribed" },
      { value: "720", label: "Hours of audio, approximately" },
      { value: "1,000+", label: "Contributors" },
      { value: "80-100", label: "People in the coordinating team" },
    ],
  },
  {
    category: "AI data · Quality control",
    title: "Audio quality control across 11 countries",
    description:
      "A second AI data client needed quality control on recorded audio, and each language needed reviewers who speak it. We recruited and oversaw a review team for each language and ran the checks.",
    date: "February to March 2025",
    metrics: [
      { value: "22", label: "Languages completed and accepted by the client" },
      { value: "11", label: "Countries the languages come from" },
    ],
  },
  {
    category: "Talent · With Nudge Initiative",
    title: "97 scholars across northeast Nigeria",
    description:
      "With Nudge Initiative and DataCamp, we opened full premium DataCamp access to young people in Adamawa, Bauchi, Borno, Gombe, Taraba and Yobe. We ran the call for applications, scored motivation statements against a rubric and enrolled the selected scholars.",
    date: "With DataCamp",
    metrics: [
      { value: "97", label: "Scholars enrolled" },
      { value: "6", label: "Northeast states covered" },
      { value: "100", label: "Funded places on offer, approximately" },
    ],
  },
];

const PRODUCTS = [
  {
    status: "In testing",
    name: "Lugha Voice",
    description:
      "A voice-data platform. Nigerian speakers record short clips on their phones and reviewers verify each one, building speech datasets for Hausa and, later, other Nigerian languages.",
  },
  {
    status: "In development",
    name: "Kitava",
    description:
      "A mobile app for Hausa speakers learning English and Arabic from their own books, with a Hausa interface, tap-to-explain vocabulary and spaced repetition.",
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
      "Digitises books in low-resource African languages: scanned pages become text, native speakers check it, and the result is published as citable datasets.",
  },
];

const PARTNERS = [
  {
    name: "AI data companies",
    description: "International clients for speech collection, transcription, translation and quality control. Names withheld under contract.",
  },
  {
    name: "DataCamp",
    description: "Scholarship partner, with Nudge Initiative.",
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
      "Our podcast from Nudge Studio, with two new episodes every month on technology, careers and the people building in our community.",
    action: "Work with Nudge Studio",
  },
];

const MARQUEE_ITEMS = [
  "AI data operations",
  "Product development",
  "Media production",
  "Talent & training",
  "Technology & AI consultancy",
  "Community programmes",
];

function HomeSection({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`home-section ${className}`}>
      <div className="home-wrap">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section id="home" className="home-hero">
        <div className="home-wrap">
          <p className="home-eyebrow home-hero-eyebrow">Technology and innovation hub, Gombe, Nigeria</p>
          <div className="home-hero-top">
            <h1 className="home-hero-title">
              Not every Nigerian tech story starts in Lagos.
              <span>Ours starts in{"\u00a0"}Gombe.</span>
            </h1>
            <div className="home-hero-side">
              <p className="home-lead home-lead-dark">
                Nudge Innovation Hub builds language data, digital products, media and talent from northeast Nigeria, for partners at home and abroad.
              </p>
              <div className="home-hero-actions">
                <Link href="/contact" className="home-button home-button-primary">
                  Start a project
                </Link>
                <Link href="#services" className="home-button home-button-outline">
                  Explore what we do
                </Link>
              </div>
            </div>
          </div>

          <div className="home-hero-cards">
            {HERO_METRICS.map((metric) => (
              <article className="home-hero-card" key={metric.value}>
                <Image
                  src={metric.image}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className={`home-hero-card-image ${metric.imageClassName ?? ""}`}
                />
                <b>{metric.value}</b>
                <p>{metric.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={`${index}-${item}`}>{item}</span>
          ))}
        </div>
      </div>

      <HomeSection id="about" className="bg-hub-ivory">
        <div className="home-about-copy">
          <span className="home-eyebrow">Who we are</span>
          <h2 className="home-section-title">
            A technology and innovation hub <em>in Gombe, Nigeria.</em>
          </h2>
          <p>
            Nudge Innovation Hub is a registered company (RC 8460575) based in Gombe, northeast Nigeria. We work as three teams: Media, based at Nudge Studio; Tech, which includes hardware research at Nudge Lab; and Operations.
          </p>
          <p>
            Our clients include international AI data companies. Our programme partners include DataCamp, GDG Gombe and KSH Foundation. We build with people rather than just for them.
          </p>
        </div>
      </HomeSection>

      <section id="services" className="home-section home-services bg-hub-ink text-white">
        <div className="home-wrap">
          <span className="home-eyebrow home-eyebrow-dark">What we do</span>
          <h2 className="home-section-title home-section-title-dark">
            Six practices. <em>One team.</em>
          </h2>
          <p className="home-lead home-lead-dark">
            Whatever you bring us, a dataset, a product idea, a story to tell or a team to train, we take it from first conversation to finished work.
          </p>
          <div className="home-service-grid">
            {SERVICES.map((service) => (
              <article className="home-service-card" key={service.number}>
                <div className="home-service-number">{service.number}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <Link href={service.href} className="home-action">
                  {service.action}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HomeSection id="work" className="bg-hub-ivory">
        <span className="home-eyebrow">Our work</span>
        <h2 className="home-section-title">
          Selected projects, <em>with the numbers.</em>
        </h2>
        <p className="home-lead">
          Three projects: what was needed, what we did, and the result in numbers.
        </p>
        <div className="home-work-grid">
          {PROJECTS.map((project) => (
            <article className="home-work-card" key={project.title}>
              <div className="home-work-info">
                <p className="home-work-label">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.highlight && <p className="home-work-highlight">{project.highlight}</p>}
              </div>
              <div className="home-work-numbers">
                <p className="home-work-meta">{project.date}</p>
                <dl className={`home-work-metrics${project.metrics.length === 3 ? " home-work-metrics-three" : ""}`}>
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.value}</dt>
                      <dd>{metric.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
        <p className="home-work-note">
          Client names are withheld where our contracts require it.
        </p>
      </HomeSection>

      <HomeSection id="products" className="bg-hub-ink text-white">
        <span className="home-eyebrow home-eyebrow-dark">Our products</span>
        <h2 className="home-section-title home-section-title-dark">
          Products <em>we are building.</em>
        </h2>
        <p className="home-lead home-lead-dark">
          Alongside client work, our Tech team is building four products of its own. Two are in testing and two are in development.
        </p>
        <div className="home-tile-grid home-products-grid">
          {PRODUCTS.map((product) => (
            <article className="home-tile home-product-tile" key={product.name}>
              <i className="home-product-status">{product.status}</i>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </article>
          ))}
        </div>
      </HomeSection>

      <HomeSection id="partners" className="bg-hub-ivory">
        <span className="home-eyebrow">Who we work with</span>
        <h2 className="home-section-title">
          Clients and <em>programme partners.</em>
        </h2>
        <div className="home-tile-grid">
          {PARTNERS.map((partner) => (
            <article className="home-tile" key={partner.name}>
              <h3>{partner.name}</h3>
              <p>{partner.description}</p>
            </article>
          ))}
        </div>
      </HomeSection>

      <section id="team" className="home-section home-founders">
        <div className="home-wrap">
          <div className="home-founders-heading">
            <span className="home-eyebrow home-eyebrow-dark">Founders</span>
            <div>
              <h2 className="home-section-title home-section-title-dark">
                The founders <em>leading the hub.</em>
              </h2>
              <p className="home-lead home-lead-dark">
                Nudge Innovation Hub is led by its three co-founders, who run our Media, Tech and Operations teams.
              </p>
            </div>
          </div>
          <div className="home-founder-grid">
            {FOUNDERS.map((founder) => (
              <figure className="home-founder-card" key={founder.name}>
                <div className="home-founder-photo">
                  <Image
                    src={founder.src}
                    alt={`Portrait of ${founder.name}`}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <figcaption>
                  <h3>{founder.name}</h3>
                  <p className="home-founder-role">{founder.role}</p>
                  <p className="home-founder-description">{founder.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <HomeSection id="programmes" className="bg-hub-ivory">
        <span className="home-eyebrow">Programmes</span>
        <h2 className="home-section-title">
          Programmes that <em>grow local talent.</em>
        </h2>
        <p className="home-lead">
          Beyond client projects, we run programmes that grow the tech ecosystem in northeast Nigeria.
        </p>
        <div className="home-programme-grid">
          {PROGRAMMES.map((programme) => (
            <article className="home-programme-card" key={programme.title}>
              <h3>{programme.title}</h3>
              <p>{programme.description}</p>
              <Link href="/contact" className="home-action">
                {programme.action}
              </Link>
            </article>
          ))}
        </div>
      </HomeSection>

      <GalleryReel />

      <section id="contact" className="home-section home-contact">
        <svg className="home-contact-mark" viewBox="0 0 300 200" aria-hidden="true">
          <g stroke="#fff" strokeWidth="26" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 20L100 100L30 180" />
            <path d="M110 20L180 100L110 180" />
            <path d="M190 20L260 100L190 180" />
          </g>
        </svg>
        <div className="home-wrap">
          <span className="home-eyebrow home-eyebrow-dark">Work with us</span>
          <h2 className="home-contact-title">
            Tell us what <span>you are working on.</span>
          </h2>
          <p className="home-lead home-lead-dark">
            Whether you need a language data team, a product built, a story told or a team trained, send us a short brief. We usually reply within 24 to 48 hours.
          </p>
          <div className="home-contact-actions">
            <Link href="/contact" className="home-button home-button-primary">
              Start a project
            </Link>
            <Link href="/careers" className="home-button home-button-outline">
              Join the team
            </Link>
          </div>
          <div className="home-contact-links">
            <div>
              <span>Drop us a line</span>
              <a href="mailto:info@thenudgehub.com">info@thenudgehub.com</a>
            </div>
            <div>
              <span>WhatsApp</span>
              <a href="https://wa.me/2348105008154">+234 810 500 8154</a>
            </div>
            <div>
              <span>Start a project</span>
              <Link href="/contact">thenudgehub.com/contact</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
