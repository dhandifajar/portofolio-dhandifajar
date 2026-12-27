import { unstable_cache } from "next/cache";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubActivityData {
  usernames: string[];
  primaryUsername: string;
  totals: Record<string, number>;
  contributions: ContributionDay[];
  availableYears: number[];
  isFallback: boolean;
}

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

function extractUsernameFromUrl(githubUrl?: string | null): string | null {
  if (!githubUrl) return null;
  try {
    const parsed = new URL(githubUrl);
    if (!parsed.hostname.includes("github.com")) return null;
    const slug = parsed.pathname.split("/").filter(Boolean)[0];
    return slug && /^[a-zA-Z0-9-]+$/.test(slug) ? slug : null;
  } catch {
    return null;
  }
}

function resolveUsernames(githubUrl?: string | null): string[] {
  const fromEnv = process.env.GITHUB_ACTIVITY_USERNAMES?.split(",")
    .map((u) => u.trim())
    .filter((u) => /^[a-zA-Z0-9-]+$/.test(u));

  if (fromEnv && fromEnv.length > 0) {
    return Array.from(new Set(fromEnv));
  }

  const fromProfile = extractUsernameFromUrl(githubUrl);
  return [fromProfile || "dhandifajar"];
}

function computeLevel(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (maxCount <= 4) {
    if (count === 1) return 1;
    if (count === 2) return 2;
    if (count === 3) return 3;
    return 4;
  }
  const ratio = count / maxCount;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function buildEmptyYearDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

async function fetchUserContributions(
  username: string
): Promise<JogruberResponse | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}`,
      { signal: controller.signal, next: { revalidate: 3600 } }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as JogruberResponse;
  } catch {
    return null;
  }
}

export async function getGithubActivity(
  githubUrl?: string | null
): Promise<GithubActivityData> {
  const usernames = resolveUsernames(githubUrl);
  const cacheKey = usernames.join(",");

  const fetcher = unstable_cache(
    async (): Promise<GithubActivityData> => {
      const results = await Promise.all(
        usernames.map((u) => fetchUserContributions(u))
      );

      const dateCounts = new Map<string, number>();
      const totals: Record<string, number> = {};
      let anySuccess = false;

      for (const payload of results) {
        if (!payload?.contributions) continue;
        anySuccess = true;
        for (const day of payload.contributions) {
          dateCounts.set(day.date, (dateCounts.get(day.date) ?? 0) + day.count);
        }
        if (payload.total) {
          for (const [year, val] of Object.entries(payload.total)) {
            totals[year] = (totals[year] ?? 0) + val;
          }
        }
      }

      if (!anySuccess || dateCounts.size === 0) {
        const yearNow = new Date().getFullYear();
        return {
          usernames,
          primaryUsername: usernames[0] ?? "dhandifajar",
          totals: { lastYear: 0, [String(yearNow)]: 0 },
          contributions: buildEmptyYearDays(),
          availableYears: [yearNow],
          isFallback: true,
        };
      }

      const sortedDates = Array.from(dateCounts.entries()).sort(([a], [b]) =>
        a.localeCompare(b)
      );
      const maxCount = sortedDates.reduce(
        (max, [, count]) => (count > max ? count : max),
        0
      );

      const contributions: ContributionDay[] = sortedDates.map(
        ([date, count]) => ({
          date,
          count,
          level: computeLevel(count, maxCount),
        })
      );

      const yearSet = new Set<number>();
      for (const k of Object.keys(totals)) {
        const parsed = Number(k);
        if (Number.isInteger(parsed) && parsed >= 2015) {
          yearSet.add(parsed);
        }
      }
      const availableYears = Array.from(yearSet).sort((a, b) => b - a);

      const today = new Date();
      const cutoff = new Date(today);
      cutoff.setDate(today.getDate() - 364);
      const cutoffIso = cutoff.toISOString().slice(0, 10);
      totals.lastYear = contributions
        .filter((d) => d.date >= cutoffIso)
        .reduce((sum, d) => sum + d.count, 0);

      return {
        usernames,
        primaryUsername: usernames[0] ?? "dhandifajar",
        totals,
        contributions,
        availableYears: availableYears.length
          ? availableYears
          : [today.getFullYear()],
        isFallback: false,
      };
    },
    ["github-activity", cacheKey],
    { tags: ["github-activity"], revalidate: 3600 }
  );

  return fetcher();
}
