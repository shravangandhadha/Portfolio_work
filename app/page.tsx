"use client";

import React, { useEffect, useState } from "react";

// ───── CONFIGURATION: Contact, Pricing & Content ─────
const WHATSAPP_NUMBER = "919686137235";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const DEFAULT_MSG =
  "Hi SPARC.dev, I visited your website and would like to discuss a project.";

interface Service {
  id: string;
  title: string;
  price: string;
  time: string;
  popular?: boolean;
  points: string[];
  icon: React.ReactNode;
}

interface Project {
  title: string;
  category: "web" | "ml";
  badge: string;
  description: string;
  tech: string[];
  liveUrl?: string;
}

const services: Service[] = [
  {
    id: "portfolio",
    title: "Portfolio Website",
    price: "₹375",
    time: "3–5 days",
    points: [
      "Responsive modern single-page design",
      "Projects, skills & contact integration",
      "Live deployment on Vercel",
    ],
    icon: (
      <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    id: "academic",
    title: "Academic / Capstone Web App",
    price: "₹750",
    time: "5–7 days",
    points: [
      "Multi-page structured architecture",
      "Collaborative milestone-based build",
      "1-on-1 code walkthrough session",
    ],
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: "fullstack",
    title: "Full-Stack Application",
    price: "₹1,499",
    time: "2–3 weeks",
    popular: true,
    points: [
      "Next.js with Auth & full CRUD operations",
      "Supabase, MySQL, or MongoDB integration",
      "Production deployment & architecture guide",
    ],
    icon: (
      <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: "aiml",
    title: "AI / Machine Learning Solution",
    price: "₹1,249",
    time: "1–3 weeks",
    points: [
      "Data preprocessing & model training",
      "Interactive Streamlit web interface",
      "Detailed explanation of metrics & logic",
    ],
    icon: (
      <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "deployment",
    title: "Cloud & Supabase Setup",
    price: "₹199",
    time: "1–2 days",
    points: [
      "CI/CD hosting setup on Vercel",
      "Database schema & Auth configuration",
      "Environment variables & domain linking",
    ],
    icon: (
      <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    id: "bugfix",
    title: "Debugging & Optimization",
    price: "₹125",
    time: "1–2 days",
    points: [
      "API, runtime & database error resolution",
      "Core Web Vitals & load speed tuning",
      "Summary report of root causes & fixes",
    ],
    icon: (
      <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: "ui",
    title: "Figma to React UI",
    price: "₹375",
    time: "3–5 days",
    points: [
      "Pixel-accurate Figma/wireframe conversion",
      "Mobile-first responsive Tailwind layout",
      "Clean, modular React components",
    ],
    icon: (
      <svg className="w-5 h-5 text-fuchsia-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
];

const projects: Project[] = [
  {
    title: "LetsConnect",
    category: "web",
    badge: "Featured",
    description:
      "Full-stack social networking platform featuring real-time messaging, media posts, and secure user authentication.",
    tech: ["Next.js", "React", "Tailwind CSS", "MySQL", "MongoDB", "Supabase"],
    liveUrl: "https://lets-connect-2-o.vercel.app/",
  },
  {
    title: "Heart Disease Risk Predictor",
    category: "ml",
    badge: "89% Accuracy",
    description:
      "Predictive machine learning application estimating cardiovascular risk from clinical parameters. Built strictly for educational demonstration.",
    tech: ["Python", "Streamlit", "Scikit-Learn", "Pandas"],
  },
  {
    title: "Ticket Booking & Management",
    category: "web",
    badge: "Full-Stack",
    description:
      "End-to-end reservation and scheduling platform equipped with interactive calendars and role-based user controls.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://booking-management-flame.vercel.app/",
  },
];

const steps = [
  {
    title: "Share Your Requirements",
    text: "Send your project topic, core features, and target deadline via WhatsApp.",
  },
  {
    title: "Receive a Fixed Quote",
    text: "We finalize the scope, transparent pricing, and delivery milestones upfront.",
  },
  {
    title: "Iterative Development",
    text: "Review live progress previews, provide feedback, and request adjustments.",
  },
  {
    title: "Deployment & Walkthrough",
    text: "Your project goes live with a complete code walkthrough so you understand every line.",
  },
];

const faqs = [
  {
    q: "Are the listed prices final?",
    a: "Listed rates are starting prices for standard scopes. Your exact quote is confirmed upfront based on feature complexity and timeline before any work starts.",
  },
  {
    q: "Are custom domains and hosting included?",
    a: "Projects are deployed on reliable free-tier cloud platforms (such as Vercel and Supabase) at no extra cost. Paid custom domains or premium cloud tiers are billed separately at actuals.",
  },
  {
    q: "Will I be able to explain the code during reviews?",
    a: "Yes. Every project includes clean, well-commented code along with a dedicated walkthrough session so you can confidently present and extend it.",
  },
  {
    q: "Do you assist with academic or graded coursework?",
    a: "We provide technical mentorship, architecture guidance, and reference implementations. Please ensure external assistance aligns with your institution's academic integrity guidelines.",
  },
];

const filters: [string, string][] = [
  ["all", "All Projects"],
  ["web", "Full-Stack Web"],
  ["ml", "AI & Machine Learning"],
];

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Scikit-Learn",
  "Supabase",
  "MySQL",
  "Tailwind CSS",
  "Vercel",
];

// ───── REUSABLE STYLES & COMPONENTS ─────
const cardStyle =
  "bg-slate-900/60 border border-slate-800/90 rounded-2xl backdrop-blur-md transition-all duration-300";
const inputStyle =
  "w-full bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors";
const sectionStyle =
  "max-w-6xl mx-auto px-6 py-24 border-t border-slate-800/60 scroll-mt-16";

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="text-center space-y-3 mb-14">
      <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
        {sub}
      </p>
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedService, setSelectedService] = useState(services[0].title);
  const [details, setDetails] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  const inquiryMessage = `Hi SPARC.dev, I'd like to inquire about: ${selectedService}.${
    details.trim() ? `\n\nProject Details:\n${details.trim()}` : ""
  }`;

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200 relative overflow-x-hidden">
      {/* Subtle Ambient Background Glows */}
      <div className="fixed inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
      <div className="absolute -top-48 left-1/4 w-[520px] h-[520px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-72 -right-40 w-[440px] h-[440px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* ───── NAVIGATION ───── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070B14]/85 backdrop-blur-lg border-b border-slate-800/80 py-3.5 shadow-lg shadow-black/20"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center gap-4">
          <a
            href="#"
            className="font-bold text-lg tracking-tight text-white flex items-center gap-2.5 group"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-sm font-black text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
              S
            </span>
            <span>
              SPARC<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {["services", "projects", "process", "faq", "contact"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="capitalize hover:text-white transition-colors"
              >
                {id === "faq" ? "FAQ" : id}
              </a>
            ))}
          </nav>

          <a
            href={waLink(DEFAULT_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-4 py-2 rounded-xl text-xs font-semibold transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Chat on WhatsApp
          </a>
        </div>
      </header>

      {/* ───── HERO SECTION ───── */}
      <section className="relative max-w-4xl mx-auto px-6 pt-36 pb-24 md:pt-44 text-center space-y-8">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/25 text-violet-300 px-4 py-1.5 rounded-full text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          Student-Friendly Web & AI Development Studio
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
          Build it. Deploy it.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400">
            Master every line.
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          Production-ready portfolio websites, full-stack applications, and AI/ML
          models—complete with cloud deployment and a 1-on-1 code walkthrough so
          you can present with confidence.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a
            href="#services"
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-violet-600/25 transition-all"
          >
            Explore Pricing
          </a>
          <a
            href="#contact"
            className="bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-sm px-7 py-3.5 rounded-xl transition-all"
          >
            Request a Free Quote
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-slate-400 border border-slate-800/90 bg-slate-900/50 px-3 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ───── SERVICES & PRICING ───── */}
      <section id="services" className={sectionStyle}>
        <SectionHeading
          eyebrow="Transparent Rates"
          title="Services & Student Pricing"
          sub="Affordable starting rates tailored for students. Receive a fixed, all-inclusive quote before development begins."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.id}
              className={`${cardStyle} relative p-6 flex flex-col hover:-translate-y-1 hover:border-slate-700 ${
                s.popular
                  ? "!border-violet-500/80 bg-gradient-to-b from-violet-950/20 to-slate-900/70 shadow-xl shadow-violet-600/10"
                  : ""
              }`}
            >
              {s.popular && (
                <span className="absolute -top-3 right-5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                {s.icon}
              </div>

              <h3 className="mt-4 font-bold text-base text-white leading-snug">
                {s.title}
              </h3>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white">
                  {s.price}
                </span>
                <span className="text-xs text-slate-500">starting</span>
              </div>

              <p className="text-xs font-medium text-cyan-400 mt-1.5">
                Delivery: {s.time}
              </p>

              <ul className="mt-5 pt-4 border-t border-slate-800/80 space-y-2.5 text-xs text-slate-300 flex-1">
                {s.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={waLink(
                  `Hi SPARC.dev, I'm interested in the ${s.title} package (starting at ${s.price}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 text-center rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  s.popular
                    ? "bg-violet-600 hover:bg-violet-500 text-white shadow-md shadow-violet-600/20"
                    : "bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700"
                }`}
              >
                Select Package
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ───── PORTFOLIO PROJECTS ───── */}
      <section id="projects" className={sectionStyle}>
        <SectionHeading
          eyebrow="Selected Work"
          title="Recent Projects"
          sub="Explore live full-stack applications and machine learning implementations built with modern stacks."
        />

        <div className="flex justify-center gap-2 mb-10">
          {filters.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-pressed={activeTab === id}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === id
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                  : "bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div
              key={p.title}
              className={`${cardStyle} p-6 flex flex-col gap-4 hover:border-slate-700`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                  {p.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{p.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-1.5 flex-1 content-start pt-1">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-medium bg-slate-950 border border-slate-800 text-slate-300 px-2.5 py-0.5 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {p.liveUrl ? (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-center bg-slate-950 hover:bg-violet-600 border border-slate-800 hover:border-violet-500 text-white py-2.5 rounded-xl text-xs font-semibold transition-all"
                >
                  View Live Demo ↗
                </a>
              ) : (
                <a
                  href={waLink(
                    `Hi SPARC.dev, could you share a walkthrough or demo of the ${p.title} project?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-center bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 py-2.5 rounded-xl text-xs font-semibold transition-all"
                >
                  Request Demo Walkthrough
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ───── WORKFLOW PROCESS ───── */}
      <section id="process" className={sectionStyle}>
        <SectionHeading
          eyebrow="Workflow"
          title="How We Work"
          sub="A streamlined, transparent four-step process from initial concept to live deployment."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <div key={step.title} className={`${cardStyle} p-6 space-y-3`}>
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white text-sm flex items-center justify-center font-bold shadow-md shadow-violet-600/20">
                0{i + 1}
              </span>
              <h3 className="font-bold text-white pt-1">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── FAQ SECTION ───── */}
      <section id="faq" className={sectionStyle}>
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          sub="Clear answers regarding pricing, hosting, code ownership, and academic guidelines."
        />

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className={`${cardStyle} group p-5 open:border-violet-500/40`}
            >
              <summary className="cursor-pointer list-none flex items-center justify-between font-semibold text-sm text-white">
                <span>{q}</span>
                <span className="text-slate-400 group-open:rotate-180 transition-transform duration-200">
                  ▾
                </span>
              </summary>
              <p className="mt-3 pt-3 border-t border-slate-800/70 text-sm text-slate-400 leading-relaxed">
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ───── CONTACT / QUOTE FORM ───── */}
      <section id="contact" className={sectionStyle}>
        <SectionHeading
          eyebrow="Get Started"
          title="Request a Project Quote"
          sub="Select a service, outline your requirements, and connect directly on WhatsApp for a fast response."
        />

        <div className={`${cardStyle} max-w-xl mx-auto p-6 sm:p-8 space-y-5`}>
          <div>
            <label
              htmlFor="service-select"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Select Service
            </label>
            <select
              id="service-select"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className={inputStyle}
            >
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title} — Starting at {s.price}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="project-details"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Project Requirements & Target Deadline
            </label>
            <textarea
              id="project-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Example: Full-stack event booking app with user authentication and admin dashboard. Needed within 10 days."
              className={`${inputStyle} resize-none`}
            />
          </div>

          <a
            href={waLink(inquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
          >
            Send Inquiry via WhatsApp →
          </a>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="border-t border-slate-800/80 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-300">
            <span className="w-5 h-5 rounded-md bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-[10px] font-black text-white">
              S
            </span>
            <span>SPARC.dev</span>
          </div>
          <p>© {new Date().getFullYear()} SPARC.dev. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
