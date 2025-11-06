import { priorityActions } from "@/data/ncd";

export function PriorityActions() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 lg:flex-row lg:px-0">
        <div className="max-w-lg space-y-4 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
            2024–25 focus areas
          </p>
          <h2 className="text-balance text-3xl font-bold text-slate-900 sm:text-4xl">
            Accelerating the NCD cascade with targeted interventions
          </h2>
          <p className="text-base text-slate-600">
            State programme teams can adopt these evidence-informed priorities
            to bridge gaps across detection, treatment, and long-term care.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:flex-1 lg:grid-cols-3">
          {priorityActions.map((action) => (
            <article
              key={action.title}
              className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {action.title}
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                {action.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-2 w-2 flex-none rounded-full bg-sky-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
