import type { Metadata } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Gallery" };
export const dynamic = "force-static";

export default function Gallery() {
  // Every image dropped into public/gallery shows up on the next build.
  const photos = readdirSync(join(process.cwd(), "public/gallery"))
    .filter((file) => /\.(jpe?g|png|webp|avif|gif)$/i.test(file))
    .sort();

  return (
    <main className="mx-auto max-w-4xl px-6 pb-32 pt-20 sm:pt-28">
      <PageHeader title="Gallery">Moments from work, travel and everything in between.</PageHeader>
      {photos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-6 py-16 text-center text-sm text-muted-foreground">
          Photos are on their way.
        </p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((file, i) => (
            <a
              key={file}
              href={`/gallery/${encodeURIComponent(file)}`}
              target="_blank"
              className="mb-4 block overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:scale-[1.015]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/gallery/${encodeURIComponent(file)}`}
                alt={`Photo ${i + 1} of ${photos.length}`}
                loading="lazy"
                className="h-auto w-full"
              />
            </a>
          ))}
        </div>
      )}
    </main>
  );
}
