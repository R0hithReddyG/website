import type { GitHubUser } from "@/lib/github";

interface HeroProps {
  user: GitHubUser;
  totalStars: number;
}

export default function Hero({ user, totalStars }: HeroProps) {
  return (
    <section className="flex flex-col items-center gap-8 pt-20 pb-16 text-center md:flex-row md:items-start md:text-left md:gap-12">
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="h-36 w-36 overflow-hidden rounded-full ring-4 ring-accent/30 ring-offset-4 ring-offset-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatar_url}
            alt={user.login}
            className="h-full w-full object-cover"
            width={144}
            height={144}
          />
        </div>
        <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-surface bg-green-500" />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {user.name ?? user.login}
          </h1>
          <p className="mt-1 text-lg text-muted">@{user.login}</p>
        </div>

        {user.bio && (
          <p className="max-w-xl text-base leading-relaxed text-gray-400">
            {user.bio}
          </p>
        )}
        {!user.bio && (
          <p className="max-w-xl text-base leading-relaxed text-gray-400">
            Software developer exploring Machine Learning, Data Science, and
            Python-based solutions. Passionate about building intelligent systems
            and turning data into actionable insights.
          </p>
        )}

        {/* Stats row */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
          <Stat icon={<RepoIcon />} value={user.public_repos} label="repos" />
          <Stat icon={<StarIcon />} value={totalStars} label="stars" />
          <Stat icon={<FollowersIcon />} value={user.followers} label="followers" />
          <Stat icon={<FollowingIcon />} value={user.following} label="following" />
        </div>

        {/* CTA */}
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <GitHubLogo />
          View on GitHub
        </a>
      </div>
    </section>
  );
}

/* ---------- tiny helpers ---------- */

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <span className="flex items-center gap-1.5">
      {icon}
      <strong className="font-semibold text-white">{value}</strong>
      {label}
    </span>
  );
}

function RepoIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function FollowersIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function FollowingIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
