import { GitMerge } from "lucide-react";
import { links, pullRequests } from "@/lib/data";

const VISIBLE_REPOS = 5;

const repos = [...new Set(pullRequests.map((pr) => pr.repo))].map((repo) => {
  const prs = pullRequests.filter((pr) => pr.repo === repo);
  return { repo, name: prs[0].name, prs };
});

const counted = repos.map(({ name, prs }) => `${name} (${prs.length})`);

const Repos = ({ items }: { items: typeof repos }) => (
  <ul className="flex flex-col gap-5">
    {items.map(({ repo, name, prs }) => (
      <li key={repo}>
        <h3 className="flex flex-wrap items-center gap-2.5 font-serif text-lg tracking-tight sm:text-[19px]">
          {name}
          <span className="pill px-2 py-0.5 font-sans text-[11px] tracking-normal">{prs.length} merged</span>
        </h3>
        <ul className="mt-1.5 flex flex-col gap-1.5">
          {prs.map((pr) => (
            <li key={pr.number}>
              <a
                href={`https://github.com/${repo}/pull/${pr.number}`}
                data-cursor="View PR"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground sm:text-[14px]"
              >
                <GitMerge aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-purple-500" />
                <span className="transition-colors group-hover:text-foreground">
                  {pr.title} <span className="whitespace-nowrap font-mono text-[11.5px]">#{pr.number}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);

export const OpenSource = () => (
  <>
    <Repos items={repos.slice(0, VISIBLE_REPOS)} />
    {repos.length > VISIBLE_REPOS && (
      <details className="mt-5">
        <summary className="w-fit cursor-pointer text-xs font-medium text-blue-600 dark:text-blue-400">
          {repos.length - VISIBLE_REPOS} more projects
        </summary>
        <div className="mt-5">
          <Repos items={repos.slice(VISIBLE_REPOS)} />
        </div>
      </details>
    )}
    <a
      href={links.github}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-block text-xs font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
    >
      More on GitHub →
    </a>
  </>
);

export const OpenSourceHighlight = () => (
  <a
    href={links.pullRequests}
    data-cursor="See all PRs"
    target="_blank"
    rel="noopener noreferrer"
    className="flex w-fit items-center gap-2.5 rounded-lg border border-purple-500/25 bg-purple-500/5 px-3 py-2 text-xs leading-snug text-foreground/85 transition-colors hover:border-purple-500/50 sm:text-[13px]"
  >
    <GitMerge aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-purple-600 dark:text-purple-400" />
    <span>
      <strong className="font-semibold text-foreground">
        Open source:  merged pull requests
      </strong>{" "}
      across {new Intl.ListFormat("en").format(
        repos.length > 4 ? [...counted.slice(0, 3), `${repos.length - 3} more projects`] : counted
      )}
      . and many more
    </span>
  </a>
);
