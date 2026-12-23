import type { NewsItem } from "@/lib/types";

/**
 * Compact "what's happening right now" highlight list shown under the home
 * page intro. Deliberately simpler than `NewsCard`: just a title (linked to
 * the original source), a one-line summary, and the source name — a quick
 * scan, not a full card grid.
 */
export function TopStories({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-6 max-w-2xl">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Trending right now
      </h2>
      <ol className="mt-3 space-y-3">
        {items.map((item, index) => (
          <li key={item.id} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
            >
              {index + 1}
            </span>
            <div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 hover:underline dark:text-white"
              >
                {item.title}
              </a>
              <p className="line-clamp-1 text-sm text-slate-600 dark:text-slate-300">
                {item.summary}{" "}
                <span className="text-slate-400 dark:text-slate-500">
                  — {item.source}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
