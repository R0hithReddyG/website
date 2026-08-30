import { fetchGitHubData } from "@/lib/github";
import Hero from "@/components/Hero";
import LanguageChart from "@/components/LanguageChart";
import RepoCard from "@/components/RepoCard";
import ActivityTimeline from "@/components/ActivityTimeline";
import Footer from "@/components/Footer";

export const dynamic = "force-static";

export default async function HomePage() {
  const { user, repos, events, languages, totalStars } =
    await fetchGitHubData();

  const sortedRepos = [...repos].sort((a, b) => {
    if (a.fork !== b.fork) return a.fork ? 1 : -1;
    return (
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
  });

  return (
    <main>
      <Hero user={user} totalStars={totalStars} />

      {/* Gradient divider */}
      <div className="relative h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </div>

      <LanguageChart languages={languages} />

      <div className="relative h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      </div>

      {/* Repositories */}
      <section id="repositories" className="py-14">
        <div className="mb-8 flex items-center justify-between">
          <div className="section-heading">
            <h2 className="text-xl font-semibold text-white">
              Repositories
              <span className="ml-2 text-sm font-normal text-muted">
                ({sortedRepos.length})
              </span>
            </h2>
          </div>
          <a
            href={user.html_url + "?tab=repositories"}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-accent-hover"
          >
            View all on GitHub
            <svg className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sortedRepos.map((repo) => (
            <RepoCard key={repo.full_name} repo={repo} />
          ))}
        </div>
      </section>

      <div className="relative h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      </div>

      <ActivityTimeline events={events} />

      <Footer />
    </main>
  );
}
