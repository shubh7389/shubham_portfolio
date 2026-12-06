import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Download, Mail, Phone, MapPin, Linkedin, ArrowRight, ArrowUp,
  Database, Server, Cloud, Search, BarChart3, PenTool, Code2, Rocket, Moon, Sun,
  Menu, X, Trophy, Award, Sparkles, Send, GraduationCap, Briefcase,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import heroImg from "@/assets/shubham.jpg";
import { toast, Toaster } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { submitContactForm } from "@/lib/contact.server";

export const Route = createFileRoute("/")({ component: Index });

const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  );
}

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">SG</span>
          <span>Shubham<span className="text-primary">.</span></span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition hover:bg-accent"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:scale-[1.03] hover:shadow-primary/40 md:inline-flex"
          >
            Hire Me
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col p-4">
              {nav.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-accent"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <Section id="home" className="pt-32 md:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-primary/15 shadow-2xl ring-1 ring-border">
              <img
                src={heroImg}
                alt="Shubham Gandhare"
                width={800}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -right-3 top-8 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl md:block"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Available for hire
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -left-3 bottom-8 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl md:block"
            >
              <div className="text-xs text-muted-foreground">Experience</div>
              <div className="text-lg font-extrabold">4+ Years</div>
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Hello, I'm
            </span>
            <h1 className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              {["Shubham", "Gandhare"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.35, ease: "easeOut" }}
                  className={i === 1 ? "bg-gradient-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent" : ""}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <h2 className="mt-4 text-xl font-bold tracking-tight text-muted-foreground md:text-2xl">
              Database & Backend Engineer
            </h2>
            <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
              PL/SQL Developer and Software Engineer with 4+ years of experience building
              scalable Oracle and PostgreSQL database systems, backend APIs, automation
              scripts, and enterprise solutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/Shubham_Gandhare_Resume.pdf"
                download
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:scale-[1.03] hover:shadow-primary/40"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                Contact Me <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Oracle PL/SQL Expert", "PostgreSQL", "Backend APIs", "AWS EC2"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function About() {
  const services = [
    {
      icon: Database,
      title: "Database Development",
      desc: "Designing scalable Oracle & PostgreSQL schemas, stored procedures, triggers, and query optimization for enterprise workloads.",
    },
    {
      icon: Server,
      title: "API & Backend Development",
      desc: "Java Spring Boot, REST APIs, and automation scripts that integrate seamlessly with complex database systems.",
    },
    {
      icon: Cloud,
      title: "Cloud & Deployment",
      desc: "AWS EC2 deployment, Linux administration, monitoring and CI flows that keep production reliable and observable.",
    },
  ];
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">About</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">What I Do?</h2>
            <p className="mt-6 text-muted-foreground">
              I specialize in backend engineering, PL/SQL development, database optimization, and
              enterprise application support. My work focuses on building reliable database systems,
              automating processes, improving performance, and ensuring scalable backend architecture.
            </p>
            <p className="mt-4 text-muted-foreground">
              I combine database expertise with backend development skills to create efficient, secure,
              and maintainable enterprise solutions for real-world business applications.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:scale-[1.03]"
            >
              Let's Connect <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
        <div className="space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute left-0 top-0 h-full w-1.5 bg-primary" />
                <div className="flex items-start gap-4 pl-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function WorkProcess() {
  const steps = [
    { icon: Search, title: "Research", desc: "Requirement analysis and data flow understanding to ground every decision." },
    { icon: BarChart3, title: "Analyze", desc: "Query optimization and performance tuning across the data layer." },
    { icon: PenTool, title: "Design", desc: "Database schema design and API architecture built for scale." },
    { icon: Code2, title: "Development", desc: "PL/SQL packages, procedures and REST APIs built, tested and version-controlled." },
    { icon: Rocket, title: "Deploy", desc: "Production deployment with monitoring, alerting and maintenance." },
  ];
  return (
    <Section id="process" className="bg-secondary/40">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Process</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Work Process</h2>
            <p className="mt-6 text-muted-foreground">
              I design scalable backend systems with clean database architecture and optimized
              workflows. Every solution is built with performance, reliability, and maintainability
              in mind.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className={i === steps.length - 1 && steps.length % 2 === 1 ? "sm:col-span-2" : undefined}>
              <div className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:scale-110">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold">
                  {String(i + 1).padStart(2, "0")}. {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

const skills = [
  { name: "PL/SQL", value: 95 },
  { name: "Oracle Database", value: 92 },
  { name: "PostgreSQL", value: 90 },
  { name: "SQL Optimization", value: 93 },
  { name: "Java Spring Boot", value: 82 },
  { name: "AWS EC2", value: 75 },
  { name: "Linux & Shell Scripting", value: 78 },
  { name: "Python", value: 70 },
];

const experience = [
  {
    company: "Zenqua Technologies Pvt Ltd",
    role: "Senior Software Engineer",
    period: "06/2025 – 05/2026 · Indore",
    points: [
      "Oracle PL/SQL and PostgreSQL optimization",
      "Stored procedures and triggers",
      "Production issue fixing",
      "Java Spring Boot integration",
      "Automation scripting",
    ],
  },
  {
    company: "VKTechno Solutions Pvt Ltd",
    role: "Software Developer",
    period: "01/2022 – 06/2025 · Indore",
    points: [
      "Complex PL/SQL development",
      "Jasper Reports integration",
      "REST API development",
      "PostgreSQL optimization",
      "AWS EC2 deployment",
    ],
  },
];

const education = [
  { school: "Swami Vivekanand College of Engineering", degree: "B.Tech", period: "2019 – 2023" },
  { school: "Patel Public Higher Secondary School", degree: "Higher Secondary Education", period: "" },
  { school: "Vaishnav Cambridge Higher Secondary School", degree: "Secondary Education", period: "" },
];

function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  return (
    <Section id="skills">
      <div id="experience" className="absolute -mt-24" aria-hidden />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Capabilities</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Skills & Expertise</h2>
            <p className="mt-6 text-muted-foreground">
              Experienced in enterprise database systems, backend development, automation, and
              cloud deployment.
            </p>
            <div ref={ref} className="mt-8 space-y-5">
              {skills.map((s) => (
                <div key={s.name}>
                  <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                    <span>{s.name}</span>
                    <span className="text-primary">{s.value}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
                      style={{ width: inView ? `${s.value}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  {activeTab === "experience" ? (
                    <Briefcase className="h-5 w-5" />
                  ) : (
                    <GraduationCap className="h-5 w-5" />
                  )}
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight capitalize">
                  {activeTab}
                </h3>
              </div>

              {/* Dynamic Sliding Pill Tab Switcher */}
              <div className="relative inline-flex rounded-full border border-border bg-muted/40 p-1 self-start sm:self-auto">
                <button
                  onClick={() => setActiveTab("experience")}
                  className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${activeTab === "experience" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  Experience
                  {activeTab === "experience" && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-md shadow-primary/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("education")}
                  className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${activeTab === "education" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  Education
                  {activeTab === "education" && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-md shadow-primary/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Switchable Tab Content Container */}
            <div className="min-h-[380px]">
              <AnimatePresence mode="wait">
                {activeTab === "experience" ? (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {experience.map((e) => (
                      <div
                        key={e.company}
                        className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <h4 className="text-lg font-bold">{e.company}</h4>
                        <div className="mt-1 text-sm font-semibold text-primary">{e.role}</div>
                        <div className="text-xs text-muted-foreground">{e.period}</div>
                        <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                          {e.points.map((p) => (
                            <li key={p} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    {education.map((ed) => (
                      <div
                        key={ed.school}
                        className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <h4 className="text-base font-bold">{ed.degree}</h4>
                        {ed.period && <div className="mt-1 text-sm text-primary">{ed.period}</div>}
                        <div className="mt-1 text-sm text-muted-foreground">{ed.school}</div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

const projects = [
  {
    title: "Commercial Vehicle Centre (CVC)",
    desc: "Enterprise Commercial Vehicle platform for dealer data management, vehicle care programs, customer engagement, dealer enrollment, data integration and business reporting. Developed Oracle PL/SQL packages, procedures and complex queries, built Python + REST API data ingestion for external dealer and enrollment data, and implemented dealer enrollment validation, quarterly performance tracking and dealer status rules. Maintained materialized views for reporting, Liquibase-based deployments and JAMS-scheduled jobs with production support.",
    tags: ["Oracle PL/SQL", "Python", "REST APIs", "Oracle Autonomous DB", "Materialized Views", "Liquibase", "JAMS"],
    icon: Database,
  },
  {
    title: "Payment Application",
    desc: "Backend and database development for a payment application focused on reliable, consistent transaction processing. Wrote PL/SQL procedures and functions for transaction handling and validation, designed tables and constraints to protect data integrity, and tuned queries for faster transaction lookups and reporting. Supported API integration and resolved production data issues.",
    tags: ["PL/SQL", "PostgreSQL", "Java Spring Boot", "REST APIs"],
    icon: Server,
  },
  {
    title: "Contract & Ticket Management System",
    desc: "Web application for managing contracts and support tickets end to end. Designed and managed the PostgreSQL database, built backend services in Node.js and contributed to the React frontend. Handled full-cycle deployment and maintenance on AWS EC2 and Azure across development, staging and production environments, ensuring smooth integration and system reliability.",
    tags: ["PostgreSQL", "Node.js", "React", "AWS EC2", "Azure"],
    icon: Cloud,
  },
  {
    title: "Jasper Reports Integration",
    desc: "Automated business reporting by integrating Jasper Reports with Oracle and PostgreSQL databases. Designed dynamic PL/SQL reporting procedures that feed real-time PDF and Excel reports, replacing manual report preparation. Optimized the underlying queries for large datasets and worked with the application team to expose reports through the backend.",
    tags: ["Jasper Reports", "PL/SQL", "PostgreSQL", "Automation"],
    icon: BarChart3,
  },
];


function Projects() {
  return (
    <Section id="projects">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Portfolio</span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Featured Projects</h2>
          <p className="mt-4 text-muted-foreground">
            Selected enterprise systems blending database engineering, backend APIs, and cloud delivery.
          </p>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <p.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let s: number | null = null;
    const dur = 1400;
    const step = (ts: number) => {
      if (s === null) s = ts;
      const p = Math.min((ts - s) / dur, 1);
      setN(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Achievements() {
  const items = [
    { icon: Trophy, title: "Employee of the Quarter", desc: "Awarded at VKTechno Solutions for outstanding contribution to enterprise database delivery." },
    { icon: Award, title: "Bengaluru Tech Summit 2023", desc: "Selected participant — engaged with leading industry technologists." },
    { icon: Sparkles, title: "Database Optimization Wins", desc: "Drove measurable performance gains across production PL/SQL workloads." },
  ];
  const stats = [
    { v: 4, s: "+", label: "Years Experience" },
    { v: 20, s: "+", label: "Projects Shipped" },
    { v: 95, s: "%", label: "Client Satisfaction" },
    { v: 10, s: "M+", label: "Records Optimized" },
  ];
  return (
    <Section id="achievements" className="bg-secondary/40">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Achievements</span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Recognition & Impact</h2>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <a.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 rounded-3xl border border-border bg-card p-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
              <Counter to={s.v} suffix={s.s} />
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", budget: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitContactForm({
        data: {
          name,
          email,
          subject: form.subject.trim() || undefined,
          budget: form.budget.trim() || undefined,
          message,
        },
      });
      setSubmitting(false);

      if (result.success) {
        if (result.emailSent) {
          toast.success("Thanks! Your message has been sent successfully.");
        } else {
          toast.success("Thanks! Your message has been saved successfully.");
        }
        setForm({ name: "", email: "", subject: "", budget: "", message: "" });
      } else {
        toast.error("Could not send message. Please try again.");
      }
    } catch (err) {
      setSubmitting(false);
      console.error(err);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };
  const cards = [
    { icon: Phone, label: "Phone", value: "7389669746", href: "tel:7389669746" },
    { icon: Mail, label: "Email", value: "shubham.gandhare0779@gmail.com", href: "mailto:shubham.gandhare0779@gmail.com" },
    { icon: MapPin, label: "Location", value: "Indore, India" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/shubham-gandhare-4135b220a", href: "https://linkedin.com/in/shubham-gandhare-4135b220a" },
  ];
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              Let's Discuss Your Project
            </h2>
            <p className="mt-5 text-muted-foreground">
              I'm available for freelance work, backend development projects, database optimization,
              and enterprise software consulting.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {cards.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</div>
                      <div className="truncate text-sm font-semibold">{c.value}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, href: "https://linkedin.com/in/shubham-gandhare-4135b220a", label: "LinkedIn" },
                { icon: Mail, href: "mailto:shubham.gandhare0779@gmail.com", label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground transition hover:scale-110 hover:border-primary hover:text-primary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>


        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-card p-7 shadow-xl md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" v={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field label="Email" type="email" v={form.email} onChange={(v) => setForm({ ...form, email: v })} />
              <Field label="Subject" v={form.subject} onChange={(v) => setForm({ ...form, subject: v })} />
              <Field label="Budget" v={form.budget} onChange={(v) => setForm({ ...form, budget: v })} />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                maxLength={1000}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:scale-[1.02] hover:shadow-primary/40 disabled:opacity-60 sm:w-auto"
            >
              {submitting ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label, v, onChange, type = "text",
}: { label: string; v: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        value={v}
        onChange={(e) => onChange(e.target.value)}
        maxLength={200}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:px-8 md:text-left">
        <p className="text-sm text-muted-foreground">
          © 2026 Shubham Gandhare — Software Engineer & PL/SQL Developer
        </p>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <a href="#home" className="hover:text-primary">Home</a>
          <span>·</span>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <span>·</span>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition hover:scale-110"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <WorkProcess />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
