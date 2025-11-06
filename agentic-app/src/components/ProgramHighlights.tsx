import { programHighlights } from "@/data/ncd";

export function ProgramHighlights() {
  return (
    <section
      id="programmes"
      className="mx-auto max-w-6xl space-y-10 px-6 py-16 lg:px-0"
    >
      <div className="flex flex-col gap-4 text-center lg:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
          Flagship programmes
        </p>
        <h2 className="text-balance text-3xl font-bold text-slate-900 sm:text-4xl">
          Integrated initiatives under the National Programme for Prevention and
          Control of NCDs
        </h2>
        <p className="text-lg text-slate-600">
          Digital infrastructure, service delivery protocols, and collaborative
          models enabling high-impact prevention and care across the continuum.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {programHighlights.map((program) => (
          <article
            key={program.name}
            className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                {program.name}
              </span>
              <h3 className="text-xl font-semibold text-slate-900">
                {program.fullName}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {program.focus}
            </p>
            <ul className="mt-auto space-y-2 rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {program.stats.map((stat) => (
                <li key={stat} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="inline-block h-2 w-2 rounded-full bg-sky-500"
                  />
                  {stat}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
