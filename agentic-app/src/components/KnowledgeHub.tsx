import { engagementUpdates, knowledgeAssets } from "@/data/ncd";

export function KnowledgeHub() {
  return (
    <section id="knowledge" className="mx-auto max-w-6xl px-6 py-20 lg:px-0">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
              Knowledge hub
            </p>
            <h2 className="text-balance text-3xl font-bold text-slate-900 sm:text-4xl">
              Curated guidance, toolkits, and best practices
            </h2>
            <p className="text-base text-slate-600">
              Access updated policy directives, standard operating procedures,
              and behaviour change materials to accelerate programme adoption at
              the grassroots.
            </p>
          </div>
          <div className="grid gap-4">
            {knowledgeAssets.map((asset) => (
              <article
                key={asset.label}
                className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {asset.label}
                  </h3>
                  <span
                    aria-hidden
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700"
                  >
                    ↗
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {asset.description}
                </p>
                <a
                  href={asset.href}
                  className="text-sm font-semibold text-sky-700 underline-offset-4 hover:underline"
                >
                  Download resource
                </a>
              </article>
            ))}
          </div>
        </div>
        <aside
          id="engagement"
          className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-8"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
              Engagement calendar
            </p>
            <h3 className="text-2xl font-semibold text-slate-900">
              Upcoming programmes
            </h3>
            <p className="text-sm text-slate-600">
              Participate in communities of practice, policy discussions, and
              capacity building clinics.
            </p>
          </div>
          <div className="space-y-4">
            {engagementUpdates.map((update) => (
              <article
                key={update.title}
                className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
                      {update.date}
                    </p>
                    <h4 className="text-lg font-semibold text-slate-900">
                      {update.title}
                    </h4>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {update.venue}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {update.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {update.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
