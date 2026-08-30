import type { GitHubEvent } from "@/lib/github";
import { timeAgo } from "@/lib/github";

interface Props {
  events: GitHubEvent[];
}

function describeEvent(event: GitHubEvent): { icon: React.ReactNode; text: string; repo: string } {
  const payload = event.payload as Record<string, unknown>;
  const repoName = event.repo.name.split("/")[1] ?? event.repo.name;

  switch (event.type) {
    case "PushEvent": {
      const count = (payload.commits as unknown[])?.length ?? 0;
      return {
        icon: <PushIcon />,
        text: `Pushed ${count} commit${count !== 1 ? "s" : ""} to `,
        repo: repoName,
      };
    }
    case "CreateEvent":
      return {
        icon: <CreateIcon />,
        text: `Created ${payload.ref_type} "${String(payload.ref ?? "")}" in `,
        repo: repoName,
      };
    case "DeleteEvent":
      return {
        icon: <DeleteIcon />,
        text: `Deleted ${payload.ref_type} in `,
        repo: repoName,
      };
    case "IssuesEvent":
      return {
        icon: <IssueIcon />,
        text: `${String(payload.action)} issue in `,
        repo: repoName,
      };
    case "WatchEvent":
      return {
        icon: <StarIcon />,
        text: `Starred `,
        repo: repoName,
      };
    case "ForkEvent":
      return {
        icon: <ForkIcon />,
        text: `Forked `,
        repo: repoName,
      };
    case "PullRequestEvent":
      return {
        icon: <PRIcon />,
        text: `${String(payload.action)} PR in `,
        repo: repoName,
      };
    default:
      return {
        icon: <DefaultIcon />,
        text: `${event.type.replace("Event", "")} in `,
        repo: repoName,
      };
  }
}

export default function ActivityTimeline({ events }: Props) {
  if (events.length === 0) return null;

  const displayed = events.slice(0, 12);

  return (
    <section className="py-14">
      <div className="section-heading mb-8">
        <h2 className="text-xl font-semibold text-white">
          Recent Activity
        </h2>
      </div>

      <div className="glass-strong rounded-2xl p-6 md:p-8">
        <div className="relative space-y-1">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/30 via-purple-500/20 to-transparent" />

          {displayed.map((event) => {
            const { icon, text, repo } = describeEvent(event);
            return (
              <div
                key={event.id}
                className="group relative flex items-start gap-4 rounded-lg py-3 px-2 transition-colors hover:bg-white/[0.02]"
              >
                <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface ring-2 ring-[#1a1a2e] group-hover:ring-accent/20 transition-all">
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300">
                    {text}
                    <span className="font-medium text-white/80">{repo}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted/70">
                    {timeAgo(event.created_at)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Icons ── */

function PushIcon() {
  return (
    <svg className="h-3 w-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CreateIcon() {
  return (
    <svg className="h-3 w-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg className="h-3 w-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

function IssueIcon() {
  return (
    <svg className="h-3 w-3 text-purple-400" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
      <path fillRule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="h-3 w-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg className="h-3 w-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v12M18 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM18 9a9 9 0 01-9 9" />
    </svg>
  );
}

function PRIcon() {
  return (
    <svg className="h-3 w-3 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  );
}

function DefaultIcon() {
  return (
    <svg className="h-3 w-3 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
