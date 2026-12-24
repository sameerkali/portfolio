"use client";

import { useEffect, useRef, useState } from "react";

// A dot that follows the mouse and says what a click will do.
// Set the text with data-cursor; otherwise it uses the aria-label, or "Open" for links to a new tab.
const labelFor = (target: Element) => {
  const element = target.closest<HTMLElement>("[data-cursor], a, button");
  if (!element) return undefined;
  const opensTab = element instanceof HTMLAnchorElement && element.target === "_blank";
  return element.dataset.cursor ?? element.getAttribute("aria-label") ?? (opensTab ? "Open" : undefined);
};

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>();
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const hide = () => {
      if (ref.current) ref.current.hidden = true;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !ref.current) return hide();
      ref.current.hidden = false;
      ref.current.style.setProperty("--x", `${event.clientX}px`);
      ref.current.style.setProperty("--y", `${event.clientY}px`);
      setLabel(event.target instanceof Element ? labelFor(event.target) : undefined);
      setFlipped(event.clientX > innerWidth - 160);
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={ref} hidden aria-hidden="true">
      {/* White with "difference" inverts what is behind it, so the dot shows in both themes. */}
      <div
        className={`pointer-events-none fixed -left-2 -top-2 z-[60] h-4 w-4 translate-x-[var(--x)] translate-y-[var(--y)] rounded-full bg-white mix-blend-difference ${
          label ? "scale-[0.4]" : ""
        }`}
      />
      {label && (
        <div className="pointer-events-none fixed left-0 top-0 z-[60] translate-x-[var(--x)] translate-y-[var(--y)]">
          <span
            key={label}
            className={`cursor-label absolute top-2 whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background shadow-sm ${
              flipped ? "right-4" : "left-4"
            }`}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
