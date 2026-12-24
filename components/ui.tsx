import Link from "next/link";

export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="inline-flex rounded-full border border-border bg-muted/10 px-3.5 py-1 font-serif text-sm tracking-wide text-muted-foreground">
    {children}
  </h2>
);

export const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((item) => (
      <li key={item} className="pill px-2.5 py-0.5">
        {item}
      </li>
    ))}
  </ul>
);

export const PageHeader = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <header className="mb-12">
    <Link
      href="/"
      className="group mb-10 inline-flex gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
      back to home
    </Link>
    <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
    <p className="mt-3 font-serif text-lg text-muted-foreground">{children}</p>
  </header>
);
