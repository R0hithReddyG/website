import { fetchGitHubData } from "@/lib/github";
import Hero from "@/components/Hero";
import LanguageChart from "@/components/LanguageChart";
import RepoCard from "@/components/RepoCard";
import ActivityTimeline from "@/components/ActivityTimeline";
import Footer from "@/components/Footer";

// Revalidate every 0 seconds — rely entirely on fresh builds.
// The GitHub Actions cron/push triggers handle regeneration.
export const dynamic = "force-static";

export default async function HomePage() {
  const { user, repos, events, languages, totalStars } =
    await fetchGitHubData();

  // Show non-fork repos first, sorted by most recently updated
  const sortedRepos = [...repos]
    .sort((a, b) => {
      if (a.fork !== b.fork) return a.fork ? 1 : -1;
      return (
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    });

  return (
    <main>
      {/* Hero */}
      <Hero user={user} totalStars={totalStars} />

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-subtle to-transparent" />

      {/* Languages */}
      <LanguageChart languages={languages} />

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-subtle to-transparent" />

      {/* Repositories */}
      <section className="py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">
            Repositories
            <span className="ml-2 text-sm font-normal text-muted">
              ({sortedRepos.length})
            </span>
          </h2>
          <a
            href={user.html_url + "?tab=repositories"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent hover:text-accent-hover transition-colors"
          >
            View all on GitHub &rarr;
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sortedRepos.map((repo) => (
            <RepoCard key={repo.full_name} repo={repo} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-subtle to-transparent" />

      {/* Activity */}
      <ActivityTimeline events={events} />

      {/* Footer */}
      <Footer />
    </main>
  );
}
