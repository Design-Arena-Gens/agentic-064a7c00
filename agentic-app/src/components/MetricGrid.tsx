import { nationalIndicators } from "@/data/ncd";

export function MetricGrid() {
  return (
    <section
      id="indicators"
      className="mx-auto grid max-w-5xl gap-6 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-0"
    >
      {nationalIndicators.map((indicator) => (
        <article
          key={indicator.title}
          className="group flex flex-col gap-3 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
        >
          <header className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-sky-900">
              {indicator.title}
            </h3>
            <span className="text-xs font-medium text-emerald-600">
              {indicator.change}
            </span>
          </header>
          <p className="text-4xl font-bold text-sky-950">{indicator.value}</p>
          <p className="text-sm leading-relaxed text-slate-600">
            {indicator.description}
          </p>
          <span
            aria-hidden
            className="mt-auto h-1 w-12 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition group-hover:w-20"
          />
        </article>
      ))}
    </section>
  );
}
