import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import {
  profile,
  stats,
  experience,
  projects,
  skillGroups,
  education,
  languages,
} from "@/lib/data";

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="mx-auto max-w-6xl px-6">
        {/* HERO */}
        <section className="flex min-h-screen flex-col justify-center pt-28 pb-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-4 py-1.5 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for AI engineering work
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="gradient-text">{profile.name.split(" ").slice(2).join(" ")}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-xl text-muted sm:text-2xl">
              {profile.title}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted/90">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.03]"
              >
                View my work
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-lg border border-line px-6 py-3 font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-ink-2 px-5 py-6">
                  <dt className="text-3xl font-bold text-white">{s.value}</dt>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 py-24">
          <Reveal>
            <SectionHeading eyebrow="About" title="Who I am" />
          </Reveal>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {profile.summary.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="text-lg leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-surface/40 p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                  Languages
                </h3>
                <ul className="space-y-3">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-white">{l.name}</span>
                      <span className="text-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 py-24">
          <Reveal>
            <SectionHeading eyebrow="Career" title="Experience" />
          </Reveal>
          <div className="relative border-l border-line pl-8 sm:pl-12">
            {experience.map((job, i) => (
              <Reveal key={job.company + i} delay={i * 60}>
                <div className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[37px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-accent bg-ink sm:-left-[53px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <span className="text-sm text-muted">{job.period}</span>
                  </div>
                  <p className="mt-0.5 font-medium text-accent">{job.company}</p>
                  <p className="text-sm text-muted">{job.location}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-24 py-24">
          <Reveal>
            <SectionHeading eyebrow="Selected Work" title="Projects" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:bg-surface/70">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {p.tag}
                    </span>
                    <span className="text-xs text-muted">{p.org}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
                  <ul className="mt-4 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-muted/90">
                        <svg
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.1 3.1 6.8-6.8a1 1 0 0 1 1.4 0Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-ink px-2 py-1 text-xs text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 py-24">
          <Reveal>
            <SectionHeading eyebrow="Toolkit" title="Skills & Technologies" />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <Reveal key={g.name} delay={i * 70}>
                <div className="rounded-2xl border border-line bg-surface/40 p-6">
                  <h3 className="mb-4 font-semibold text-white">{g.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-line bg-ink px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/50 hover:text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* EDUCATION */}
          <Reveal delay={120}>
            <div className="mt-6 rounded-2xl border border-line bg-gradient-to-br from-surface/60 to-ink-2 p-7">
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-accent">
                Education
              </h3>
              <p className="text-xl font-semibold text-white">{education.degree}</p>
              <p className="mt-1 text-muted">{education.school}</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent">
                🏅 {education.honors}
              </span>
            </div>
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-24">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-surface/70 to-ink-2 p-10 text-center sm:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s build something <span className="gradient-text">intelligent</span>.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
                Open to roles and collaborations in Generative AI, LLM systems, and backend
                engineering. The fastest way to reach me is email.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.03]"
                >
                  {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-line px-6 py-3 font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
              <p className="mt-6 text-sm text-muted">
                {profile.phone} · {profile.location}
              </p>
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-line py-8 text-center text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.
        </footer>
      </main>
    </>
  );
}
