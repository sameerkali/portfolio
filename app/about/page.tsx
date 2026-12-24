import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { OpenSourceHighlight } from "@/components/open-source";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-10">
    <h2 className="mb-3 font-serif text-xl font-medium tracking-tight text-foreground">{title}</h2>
    <div className="flex flex-col gap-3">{children}</div>
  </section>
);

export default function About() {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-32 pt-20 sm:pt-28">
      <PageHeader title="Sameer Faridi">aka sameerkali</PageHeader>
      <div className="text-[14.5px] leading-relaxed text-foreground/85 sm:text-[15px]">
        <div className="flex flex-col gap-4">
          <p>
            Hey, I&apos;m Sameer, a full-stack and mobile engineer from Delhi. For over 4 years I&apos;ve owned frontend
            architecture and shipped production systems across travel, fitness, wellness and fantasy sports.
          </p>
          <p>
            These days I also put GenAI into those products: RAG pipelines, LLM APIs and agent workflows that live inside
            features people already use. And I debug production so users don&apos;t have to.
          </p>
          <OpenSourceHighlight />
        </div>

        <Section title="Career">
          <p>
            I&apos;m a Software Engineer at Adventure, Inc., building a global travel platform. I own its Insurance module
            and built the admin panel its operations teams share.
          </p>
          <p>
            Before that I spent over two years at Byte Digital, an Australian company, where I went from Software Engineer
            to Senior Technology Consultant. I started at Kurmato in 2022, building wellness and fantasy sports products.
          </p>
          <Link href="/work" className="w-fit text-xs font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400">
            Full work history →
          </Link>
        </Section>

        <Section title="Building Expendifii">
          <p>
            My father and relatives have been in transport for years, and I grew up watching paper goods receipts filled in
            by hand: twenty-plus fields, three copies, every trip. In 2025 I built BiltyOne to fix that.
          </p>
          <p>
            Review and LOL came the same way. Together the three products now have 89 paying businesses.{" "}
            <a href="https://www.expendifii.com/" target="_blank" rel="noopener noreferrer" className="inline-link">
              See Expendifii
            </a>
          </p>
        </Section>

        <Section title="Education">
          <p>
            Bachelor of Computer Applications, Hi-Tech Institute of Engineering and Technology, Ghaziabad (2020 - 2023).
          </p>
        </Section>

        <Section title="Beyond the code">
          <p>
            I&apos;m curious and I don&apos;t like wasted time. If I&apos;ve got a spare hour, I&apos;d rather build something
            with it. I speak English and Hindi.
          </p>
        </Section>
      </div>
      <ContactLinks />
    </main>
  );
}
