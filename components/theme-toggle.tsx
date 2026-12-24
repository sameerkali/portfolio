"use client";

import { Moon, Sun } from "lucide-react";

// Missing from this TypeScript version's DOM types, and from older browsers.
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

const switchTheme = () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
};

export function ThemeToggle() {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return switchTheme();

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    doc.startViewTransition(switchTheme).ready.then(
      () =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
        ),
      () => {} // Rejects when another click interrupts the reveal; the theme has still changed.
    );
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      data-cursor="Switch theme"
      className="fixed right-6 top-6 z-50 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-transform hover:scale-105 focus-visible:rounded-full active:scale-95"
    >
      <Sun className="absolute h-[18px] w-[18px] rotate-[25deg] scale-50 opacity-0 transition duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" />
      <Moon className="absolute h-[18px] w-[18px] transition duration-300 dark:-rotate-[25deg] dark:scale-50 dark:opacity-0" />
    </button>
  );
}
