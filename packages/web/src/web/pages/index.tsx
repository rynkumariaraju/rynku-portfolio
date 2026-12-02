import type { ReactNode } from "react";

const contact = {
  email: "rynkuraju@gmail.com",
  phone: "+1 437-774-4963",
  linkedin: "https://linkedin.com/in/rynku-maria-raju",
  github: "https://github.com/rynkumariaraju",
};

const stats = [
  { value: "500+", label: "security vulnerabilities fixed at Guidehouse" },
  { value: "9", label: "automated Selenium tests passing in my practice project" },
  { value: "2 yrs", label: "of accurate digital record-keeping in care" },
];

const skillGroups = [
  {
    title: "Software Development",
    items: ["Java", "Python", "JavaScript", "REST APIs", "Backend development", "Code reviews", "Git"],
  },
  {
    title: "Data & Databases",
    items: ["SQL", "MySQL", "PostgreSQL", "Data storage and queries", "Microsoft Excel", "Python for data science (IBM)", "Business intelligence (Google)"],
  },
  {
    title: "Testing & Quality",
    items: ["Selenium WebDriver", "TestNG", "Maven", "Automated test cases", "Black box testing", "RSpec", "RuboCop", "Brakeman"],
  },
  {
    title: "Systems & Tools",
    items: ["Linux", "Basic networking", "Jira", "Bitbucket", "GitHub", "Microsoft Word", "Documentation"],
  },
];

const projects = [
  {
    title: "Alcohol Consumption Analysis Using Machine Learning",
    summary:
      "MSc dissertation. Prepared a public dataset, ran exploratory analysis, and compared deep neural networks, gradient boosting, random forests and decision trees. Gradient boosting performed best for predicting heavier consumption.",
    tags: ["Python", "Jupyter", "Machine Learning", "Data Analysis"],
    link: "https://github.com/rynkumariaraju/dissertationproject",
  },
  {
    title: "Selenium Test Automation Practice Project",
    summary:
      "Browser test suite in Java using Selenium 4, TestNG and Maven. Covers login and cart flows on a practice e-commerce site. 9 tests, all passing.",
    tags: ["Java", "Selenium 4", "TestNG", "Maven"],
    link: "https://github.com/rynkumariaraju/selenium-practice-java",
  },
  {
    title: "AI Resume Analyzer",
    summary:
      "Ruby on Rails app. Upload a PDF resume, extract its text with pdf-reader, and request AI-generated feedback through the OpenAI API.",
    tags: ["Ruby on Rails", "OpenAI API", "PDF parsing"],
    link: "https://github.com/rynkumariaraju/ai-resume-analyzer",
  },
  {
    title: "Message Me: Real-Time Chat",
    summary:
      "Ruby on Rails chat app with a chatroom, login and logout, message submission, and Action Cable WebSocket endpoint for real-time messages.",
    tags: ["Ruby on Rails", "Action Cable", "WebSockets"],
    link: "https://github.com/rynkumariaraju/message-me",
  },
  {
    title: "Project Management Application",
    summary:
      "Ruby on Rails app with project and user resources, login and sessions, nested comments on projects, and project status changes.",
    tags: ["Ruby on Rails", "REST routes", "Authentication"],
    link: "https://github.com/rynkumariaraju/project_conversation_history",
  },
  {
    title: "Alpha Blog",
    summary:
      "Ruby on Rails 7.1 blog with article and category resources, user registration, and session login. Built with Active Record, Bootstrap 5 and Hotwire.",
    tags: ["Ruby on Rails 7", "Active Record", "Hotwire"],
    link: "https://github.com/rynkumariaraju/alphablogapp",
  },
  {
    title: "Depot Store Application",
    summary:
      "Rails learning project modelling an online store: products, shopping carts and line items, with the catalogue as the home page.",
    tags: ["Ruby on Rails 5", "Active Record", "SQLite"],
    link: "https://github.com/rynkumariaraju/scaffolding_depot_app",
  },
  {
    title: "University Course Enrollment Application",
    summary:
      "Rails learning project for course listings, student resources, login and a student course-enrolment action.",
    tags: ["Ruby on Rails", "Routing", "Authentication"],
    link: "https://github.com/rynkumariaraju/univ_app",
  },
];


const experience = [
  {
    role: "Software Development Intern",
    org: "Vosyn",
    dates: "October 2026 – Present",
    points: ["Backend development and REST API work in JavaScript and Python within a development team."],
  },
  {
    role: "Software Engineer",
    org: "Guidehouse India Pvt. Ltd., Trivandrum",
    dates: "January 2020 – December 2021",
    points: [
      "Worked on RevRemit, a healthcare financial application that converts paper EOBs into electronic 835 remittance files for banks, hospitals and financial services organizations in the USA and UK, as part of a team of 20.",
      "Investigated and fixed bugs and more than 500 security vulnerabilities, verifying each fix with RSpec, RuboCop and Brakeman. Recognized with the Guidehouse GEM Award (February 2021).",
      "Wrote and maintained REST APIs; worked with MySQL and PostgreSQL data storage and SQL queries.",
      "Tracked work in Jira; contributed to code reviews and worked with product management to simplify API design.",
      "Mentored junior developers and peers.",
    ],
  },
  {
    role: "Care Assistant",
    org: "Kay Care Services Limited (Merit Homecare), Newcastle upon Tyne, UK",
    dates: "August 2023 – September 2025",
    points: ["Recorded visit observations and maintained accurate digital care records in Birdie, with attention to detail and documentation standards."],
  },
];

const education = [
  { degree: "MSc in Advanced Computer Science", school: "Northumbria University, UK", dates: "2022 – 2023" },
  { degree: "BTech in Computer Science and Engineering", school: "Saintgits College of Engineering, India", dates: "2015 – 2019" },
];

const certs = [
  "IBM Data Analyst Professional Certificate",
  "IBM Python for Data Science, AI & Development",
  "Selenium Automation Testing Training (Obsqura Zone)",
  "Google Business Intelligence Professional Certificate",
  "Google Prompting Essentials",
];

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#5B6575]">{eyebrow}</p>
      <h2 className="mb-8 mt-2 text-3xl font-semibold text-[#1F3A5F]">{title}</h2>
      {children}
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-white font-[Poppins] text-[#171717]">
      <nav className="sticky top-0 z-10 border-b border-[#E2E6EC] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm">
          <span className="font-semibold text-[#1F3A5F]">Rynku Raju</span>
          <div className="hidden gap-6 text-[#374151] md:flex">
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="bg-[#1F3A5F] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-sm uppercase tracking-[0.2em] text-[#B8C7DB]">Toronto, Ontario · Canadian Permanent Resident</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">Rynku Maria Raju</h1>
          <p className="mt-4 max-w-2xl text-xl text-[#E2E8F0]">
            Software developer and data analyst. I build and test backend systems, work with SQL and Linux, and document what I ship.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a className="rounded-md bg-white px-5 py-2.5 font-medium text-[#1F3A5F]" href="#projects">See my work</a>
            <a className="rounded-md border border-white/40 px-5 py-2.5" href={`mailto:${contact.email}`}>Email me</a>
            <a className="rounded-md border border-white/40 px-5 py-2.5" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="rounded-md border border-white/40 px-5 py-2.5" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="mt-14 grid gap-6 border-t border-white/20 pt-8 md:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-semibold">{s.value}</p>
                <p className="mt-1 text-sm text-[#B8C7DB]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <Section id="skills" eyebrow="What I do" title="Skills">
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.title} className="rounded-xl bg-[#F5F7FA] p-6">
              <h3 className="mb-4 font-semibold text-[#1F3A5F]">{g.title}</h3>
              <ul className="flex flex-wrap gap-2 text-sm text-[#374151]">
                {g.items.map((i) => (
                  <li key={i} className="rounded-full bg-white px-3 py-1 ring-1 ring-[#E2E6EC]">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Selected work" title="Projects">
        <div className="grid gap-6">
          {projects.map((p) => (
            <article key={p.title} className="rounded-xl border border-[#E2E6EC] p-6 md:p-8">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-[#374151]">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {p.tags.map((t) => (
                  <span key={t} className="rounded bg-[#1F3A5F] px-2 py-1 text-white">{t}</span>
                ))}
              </div>
              <a className="mt-5 inline-block text-sm font-medium text-[#1F3A5F] underline" href={p.link} target="_blank" rel="noreferrer">
                View code on GitHub
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Background" title="Experience">
        <div className="space-y-10">
          {experience.map((e) => (
            <div key={e.role + e.org} className="grid gap-4 md:grid-cols-[1fr_3fr]">
              <div>
                <p className="text-sm text-[#5B6575]">{e.dates}</p>
                <h3 className="mt-1 font-semibold">{e.role}</h3>
                <p className="text-sm italic text-[#5B6575]">{e.org}</p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-[#374151]">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Learning" title="Education & Certifications">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            {education.map((ed) => (
              <div key={ed.degree}>
                <p className="text-sm text-[#5B6575]">{ed.dates}</p>
                <h3 className="font-semibold">{ed.degree}</h3>
                <p className="text-sm text-[#5B6575]">{ed.school}</p>
              </div>
            ))}
          </div>
          <ul className="list-disc space-y-2 pl-5 text-[#374151]">
            {certs.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Section>

      <section id="contact" className="bg-[#1F3A5F] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B8C7DB]">Contact</p>
          <h2 className="mt-2 text-3xl font-semibold">Let's talk about your next role</h2>
          <p className="mt-4 text-[#E2E8F0]">
            <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}
          </p>
        </div>
      </section>

      <footer className="py-6 text-center text-sm text-[#5B6575]">Rynku Maria Raju · Toronto, Ontario</footer>
    </div>
  );
}

export default Index;
