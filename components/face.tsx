"use client";

import { useEffect, useRef } from "react";

// Decorative avatar: blinks on its own and looks towards the pointer.
export function Face() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const look = (event: PointerEvent) => {
      const face = ref.current;
      if (!face) return;
      const box = face.getBoundingClientRect();
      const angle = Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2);
      (face.firstElementChild as HTMLElement).style.transform =
        `translate(${Math.cos(angle) * 4}px, ${Math.sin(angle) * 4}px)`;
    };
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-black shadow-sm ring-1 ring-black/10 transition-transform hover:scale-110 dark:ring-white/25"
    >
      <span className="flex gap-3 transition-transform duration-100">
        <span className="blink h-1.5 w-1.5 rounded-full bg-white" />
        <span className="blink h-1.5 w-1.5 rounded-full bg-white" />
      </span>
    </span>
  );
}
