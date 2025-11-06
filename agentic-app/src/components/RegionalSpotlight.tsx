import { regionalLeaders } from "@/data/ncd";

export function RegionalSpotlight() {
  return (
    <section className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-6xl space-y-10 px-6 lg:px-0">
        <div className="space-y-3 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            State innovation gallery
          </p>
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">
            Spotlight on high-performing states and union territories
          </h2>
          <p className="text-base text-slate-200">
            Replicable models driving impact at population scale. Connect with
            peers adopting digital health toolkits, community engagement, and
            capacity building strategies.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          {regionalLeaders.map((leader) => (
            <article
              key={leader.state}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition hover:-translate-y-1 hover:bg-white/[0.08]"
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
                  {leader.state}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {leader.highlight}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {leader.impact}
              </p>
              <a
                href="#engagement"
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-sky-200 transition hover:text-white"
              >
                View playbook
                <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
