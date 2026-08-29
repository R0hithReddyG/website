import type { LanguageStat } from "@/lib/github";

interface Props {
  languages: LanguageStat[];
}

export default function LanguageChart({ languages }: Props) {
  return (
    <section className="py-12">
      <h2 className="mb-6 text-xl font-semibold text-white">
        Languages &amp; Technologies
      </h2>

      {/* Stacked bar */}
      <div className="mb-6 flex h-4 overflow-hidden rounded-full bg-subtle">
        {languages.map((lang) => (
          <div
            key={lang.name}
            className="h-full transition-all"
            style={{
              width: `${lang.percentage}%`,
              backgroundColor: lang.color,
            }}
            title={`${lang.name}: ${lang.percentage.toFixed(0)}%`}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {languages.map((lang) => (
          <span key={lang.name} className="flex items-center gap-2 text-sm text-gray-400">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: lang.color }}
            />
            {lang.name}
            <span className="text-muted">{lang.count} repos</span>
          </span>
        ))}
      </div>
    </section>
  );
}
