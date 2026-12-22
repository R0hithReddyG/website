import type { GitHubRepo } from "@/lib/github";
import { timeAgo } from "@/lib/github";

interface Props {
  repo: GitHubRepo;
}

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
};

export default function RepoCard({ repo }: Props) {
  const langColor = LANG_COLORS[repo.language ?? ""] ?? "#6b7280";

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group gradient-border flex flex-col justify-between rounded-xl p-[1px]"
    >
      <div className="flex h-full flex-col justify-between rounded-xl bg-[#111827] p-5 transition-all duration-300">
        {/* Top */}
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
              <svg
                className="h-4 w-4 text-muted group-hover:text-accent transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
            </div>
            <h3 className="truncate text-[15px] font-semibold text-white group-hover:text-accent transition-colors">
              {repo.name}
            </h3>
            {repo.fork && (
              <span className="ml-auto shrink-0 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted">
                Fork
              </span>
            )}
          </div>

          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-400/90">
            {repo.description ?? (
              <span className="italic text-gray-500/70">No description provided.</span>
            )}
          </p>

          {/* Topics */}
          {repo.topics.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {repo.topics.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent/90 ring-1 ring-accent/10"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="mt-auto flex items-center gap-4 border-t border-white/5 pt-3 text-xs text-muted">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: langColor }}
              />
              {repo.language}
            </span>
          )}
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v12M18 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM18 9a9 9 0 01-9 9" />
              </svg>
              {repo.forks_count}
            </span>
          )}
          <span className="ml-auto text-muted/70">{timeAgo(repo.updated_at)}</span>
        </div>
      </div>
    </a>
  );
}
