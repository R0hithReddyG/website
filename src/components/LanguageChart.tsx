import type { LanguageStat } from "@/lib/github";

interface Props {
  languages: LanguageStat[];
}

export default function LanguageChart({ languages }: Props) {
  return (
    <section className="py-14">
      <div className="section-heading mb-8">
        <h2 className="text-xl font-semibold text-white">
          Languages &amp; Technologies
        </h2>
      </div>

      <div className="glass-strong rounded-2xl p-6 md:p-8">
        {/* Stacked bar */}
        <div className="mb-8 flex h-5 overflow-hidden rounded-full bg-black/30">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="h-full transition-all duration-500"
              style={{
                width: `${lang.percentage}%`,
                backgroundColor: lang.color,
              }}
              title={`${lang.name}: ${lang.percentage.toFixed(0)}%`}
            />
          ))}
        </div>

        {/* Language list with progress bars */}
        <div className="grid gap-4 sm:grid-cols-2">
          {languages.map((lang) => (
            <div key={lang.name} className="group">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-sm font-medium text-gray-300">
                  <span
                    className="inline-block h-3 w-3 rounded-sm"
                    style={{ backgroundColor: lang.color }}
                  />
                  {lang.name}
                </span>
                <span className="text-xs font-mono text-muted">
                  {lang.percentage.toFixed(0)}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-black/30">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                />
              </div>
              <p className="mt-1 text-xs text-muted">
                {lang.count} {lang.count === 1 ? "repo" : "repos"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
