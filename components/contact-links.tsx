import { CalendarCheck, FileText, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { links } from "@/lib/data";

const XLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { label: "Email", href: links.email, Icon: Mail },
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "X (Twitter)", href: links.x, Icon: XLogo },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
];

export const ContactLinks = () => (
  <div className="mt-6">
    <div className="flex flex-wrap gap-2.5 text-[13px] font-medium">
      <a
        href={links.call}
        data-cursor="Pick a time"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-foreground bg-foreground px-4 py-2 text-background transition-transform hover:scale-[1.03] focus-visible:rounded-full active:scale-95"
      >
        <CalendarCheck className="h-4 w-4" /> Book a Call
      </a>
      <a
        href={links.resume}
        data-cursor="View PDF"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 transition-colors hover:bg-muted/60 focus-visible:rounded-full active:scale-95"
      >
        <FileText className="h-4 w-4" /> Resume
      </a>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="pill gap-1.5 px-3 py-1 hover:bg-muted/60 hover:text-foreground focus-visible:rounded-full"
        >
          <Icon className="h-3.5 w-3.5 opacity-80" /> {label}
        </a>
      ))}
    </div>
  </div>
);
