import {
  Calculator, Code2, Dumbbell, Film, Gamepad2, GraduationCap, HeartPulse, Stamp, Star, Truck, Wrench,
} from "lucide-react";
import { ContactLinks } from "@/components/contact-links";
import { Face } from "@/components/face";
import { GitHubActivity } from "@/components/github-activity";
import { OpenSource, OpenSourceHighlight } from "@/components/open-source";
import { Chips, SectionLabel } from "@/components/ui";
import { type Project, profile, projectGroups, skills } from "@/lib/data";
import { getContributions } from "@/lib/github";

export const revalidate = 86400;

const icons: Record<string, React.ReactNode> = {
  truck: <Truck className="text-amber-500" />,
  star: <Star className="text-yellow-500" />,
  stamp: <Stamp className="text-rose-500" />,
  health: <HeartPulse className="text-sky-500" />,
  math: <Calculator className="text-violet-500" />,
  education: <GraduationCap className="text-emerald-500" />,
  home: <Wrench className="text-orange-500" />,
  code: <Code2 className="text-blue-500" />,
  game: <Gamepad2 className="text-fuchsia-500" />,
  film: <Film className="text-red-500" />,
  gym: <Dumbbell className="text-teal-500" />,
};

const ProjectRow = ({ project }: { project: Project }) => (
  <a href={project.href} data-cursor="Visit" target="_blank" rel="noopener noreferrer" className="group flex gap-2.5">
    <span
      aria-hidden="true"
      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center transition-transform group-hover:scale-110 [&>svg]:h-[18px] [&>svg]:w-[18px]"
    >
      {icons[project.icon]}
    </span>
    <span className="flex flex-col gap-1">
      <span className="flex flex-wrap items-center gap-2.5">
        <span className="font-serif text-lg tracking-tight transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400 sm:text-[19px]">
          {project.name}
        </span>
        {project.badge && <span className="pill px-2 py-0.5 text-[11px]">{project.badge}</span>}
      </span>
      <span className="max-w-xl text-[13.5px] leading-relaxed text-muted-foreground sm:text-[14px]">
        {project.description}
      </span>
      {project.stack && <span className="font-mono text-[11.5px] text-muted-foreground">{project.stack}</span>}
    </span>
  </a>
);

export default async function Home() {
  const days = await getContributions(profile.github);

  return (
    <main className="mx-auto max-w-2xl px-6 pb-32 pt-24 sm:pt-32">
      <header>
        <h1 className="flex items-center gap-2.5 font-serif text-3xl tracking-tight sm:gap-3 sm:text-4xl">
          Hey, <Face />
          <span className="whitespace-nowrap border-b-[2.5px] border-blue-500 font-medium">I&apos;m Sameer</span>
        </h1>
        <p className="mt-4 text-sm font-medium text-foreground/75 sm:text-[15px]">
          {profile.name}, {profile.role}
        </p>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-[13px]">
          {profile.location} <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {profile.availability}
          </span>
        </p>

        <div className="mt-5 flex max-w-xl flex-col gap-3.5 text-[14.5px] leading-relaxed text-foreground/85 sm:text-[15px]">
          <div>
            <p>
              Software Engineer at{" "}
              <a href="https://adventurekk.com/" target="_blank" rel="noopener noreferrer" className="inline-link">
                Adventure, Inc.
              </a>
              , where I own the Insurance module of a global travel platform.
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-[13px]">
              Founder:{" "}
              <a href="https://www.expendifii.com/" target="_blank" rel="noopener noreferrer" className="inline-link">
                Expendifii
              </a>
              . Three live products, used by 89 paying Indian businesses.
            </p>
          </div>
          <OpenSourceHighlight />
          <div className="flex flex-col gap-1.5 text-[13.5px] text-muted-foreground sm:text-[14px]">
            <p>
              Before that: <strong className="font-medium text-foreground/90">Senior Technology Consultant at </strong>
              <a href="https://byte-digital.com.au/" target="_blank" rel="noopener noreferrer" className="inline-link">
                Byte Digital
              </a>
              . Took a global travel agency&apos;s hotel page from 40 to 98 on Lighthouse Performance.
            </p>
            <p>
              Started out: <strong className="font-medium text-foreground/90">Full Stack Developer at Kurmato</strong>
            </p>
            <p className="mt-1 font-medium text-foreground/85">
              Open to GenAI / AI Engineer and full-stack product roles. Let&apos;s talk.
            </p>
          </div>
        </div>
        <ContactLinks />
      </header>

      <section id="open-source" className="mt-14 scroll-mt-10 sm:mt-16">
        <SectionLabel>Open Source</SectionLabel>
        <div className="mt-5">
          <OpenSource />
        </div>
      </section>

      <section className="mt-14 sm:mt-16">
        <SectionLabel>Projects</SectionLabel>
        <div className="mt-5 flex flex-col gap-7">
          {projectGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-3.5 flex items-center gap-3">
                <h3 className="font-serif text-base text-foreground/80 sm:text-[17px]">{group.title}</h3>
                <div className="h-px flex-1 bg-border/60" />
              </div>
              <div className="flex flex-col gap-4">
                {group.projects.map((project) => (
                  <ProjectRow key={project.name} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 sm:mt-16">
        <SectionLabel>Technical Skills</SectionLabel>
        <dl className="mt-6 flex flex-col gap-4">
          {skills.map(({ group, items }) => (
            <div key={group} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
              <dt className="shrink-0 font-serif text-[15px] text-foreground/80 sm:w-[210px]">{group}</dt>
              <dd>
                <Chips items={items} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {days.length > 0 && <GitHubActivity user={profile.github} days={days} />}
    </main>
  );
}
