import type { Metadata } from "next";
import { Chips, PageHeader } from "@/components/ui";
import { jobs } from "@/lib/data";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-32 pt-20 sm:pt-28">
      <PageHeader title="Work Experience">Where I&apos;ve built, shipped and led since 2022.</PageHeader>
      <div className="flex flex-col divide-y divide-border">
        {jobs.map((job) => (
          <article key={job.company + job.role} className="py-12 first:pt-2">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-4">
              <div>
                <h2 className="flex flex-wrap items-center gap-2.5 text-lg font-semibold tracking-tight sm:text-xl">
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                  {job.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium leading-4 tracking-normal text-emerald-700 dark:text-emerald-400">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Working
                    </span>
                  )}
                </h2>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{job.role}</p>
              </div>
              <div className="shrink-0 text-xs text-muted-foreground sm:text-right">
                <p className="text-[13px] font-medium">{job.period}</p>
                <p className="mt-0.5">{job.place}</p>
              </div>
            </div>
            {job.stack.length > 0 && (
              <>
                <h3 className="mb-2 mt-5 text-xs font-medium text-muted-foreground">Technologies &amp; Tools</h3>
                <Chips items={job.stack} />
              </>
            )}
            <h3 className="mb-2 mt-5 text-[13px] font-semibold">What I&apos;ve done</h3>
            <ul className="flex list-disc flex-col gap-2 pl-4 text-[13.5px] leading-relaxed text-muted-foreground sm:text-[14px]">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </main>
  );
}
