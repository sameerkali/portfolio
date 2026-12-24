export type Day = { date: string; level: number; count: number };

// GitHub has no public JSON for the contribution calendar, so this reads the profile's HTML fragment.
export function parseContributions(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, id, label] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)) {
    counts.set(id, label === "No" ? 0 : Number(label.replace(/,/g, "")));
  }
  return [...html.matchAll(/<td[^>]*\sdata-date="([^"]+)"\s+id="([^"]+)"\s+data-level="(\d)"/g)]
    .map(([, date, id, level]) => ({ date, level: Number(level), count: counts.get(id) ?? 0 }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getContributions(user: string): Promise<Day[]> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(10000),
    });
    return res.ok ? parseContributions(await res.text()) : [];
  } catch (error) {
    console.error("GitHub contributions unavailable", error);
    return [];
  }
}
