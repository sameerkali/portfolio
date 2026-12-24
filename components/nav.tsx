"use client";

import { Briefcase, Home, Image, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/work", label: "Work", Icon: Briefcase },
  { href: "/about", label: "About", Icon: User },
  { href: "/gallery", label: "Gallery", Icon: Image },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-border bg-background/70 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {pages.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={`flex h-10 items-center justify-center gap-1.5 rounded-full text-xs font-medium transition-colors focus-visible:rounded-full ${
                active ? "bg-foreground px-3.5 text-background" : "w-10 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              {active && label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
