// ---------------------------------------------------------------------------
// GitHub data-fetching layer — runs at BUILD TIME only (static generation).
// Every push to main triggers a rebuild, keeping the site current.
// ---------------------------------------------------------------------------

export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  name: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  email: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  created_at: string;
  fork: boolean;
  homepage: string | null;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: Record<string, unknown>;
}

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Rust: "#dea584",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
  Markdown: "#083fa1",
  "": "#6b7280",
};

function getLanguageColor(lang: string): string {
  return LANGUAGE_COLORS[lang] ?? "#6b7280";
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const headers: Record<string, string> = GITHUB_TOKEN
  ? { Authorization: `Bearer ${GITHUB_TOKEN}` }
  : { "User-Agent": "portfolio-build" };

async function ghFetch<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers,
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${url}`);
  return res.json() as Promise<T>;
}

export async function fetchGitHubData() {
  const BASE = "https://api.github.com";

  const [user, repos, events] = await Promise.all([
    ghFetch<GitHubUser>(`${BASE}/users/R0hithReddyG`),
    ghFetch<GitHubRepo[]>(
      `${BASE}/users/R0hithReddyG/repos?per_page=100&sort=updated`
    ),
    ghFetch<GitHubEvent[]>(
      `${BASE}/users/R0hithReddyG/events/public?per_page=30`
    ),
  ]);

  // Aggregate language statistics from repos
  const langMap = new Map<string, number>();
  const nonForkRepos = repos.filter((r) => !r.fork);
  nonForkRepos.forEach((r) => {
    if (r.language) {
      langMap.set(r.language, (langMap.get(r.language) ?? 0) + 1);
    }
  });

  const totalLangRepos = Array.from(langMap.values()).reduce((a, b) => a + b, 0);
  const languages: LanguageStat[] = Array.from(langMap.entries())
    .map(([name, count]) => ({
      name,
      count,
      percentage: totalLangRepos > 0 ? (count / totalLangRepos) * 100 : 0,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.count - a.count);

  // Total stars
  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);

  return { user, repos, events, languages, totalStars };
}

/** Human-readable relative time */
export function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );
  const intervals: [number, string][] = [
    [31536000, "year"],
    [2592000, "month"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ];
  for (const [secs, label] of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) return `${count} ${label}${count > 1 ? "s" : ""} ago`;
  }
  return "just now";
}
