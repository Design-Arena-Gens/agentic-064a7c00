import { performanceTrends } from "@/data/ncd";

const colors = {
  screened: "#0ea5e9",
  referrals: "#22c55e",
  teleConsults: "#6366f1",
};

const maxValue = Math.max(
  ...performanceTrends.flatMap((entry) => [
    entry.screened,
    entry.referrals,
    entry.teleConsults,
  ])
);

function buildPath(key: "screened" | "referrals" | "teleConsults") {
  const points = performanceTrends.map((entry, index) => {
    const x = (index / (performanceTrends.length - 1)) * 100;
    const y = 100 - (entry[key] / maxValue) * 100;
    return `${x},${y}`;
  });

  return `M ${points.join(" L ")}`;
}

export function TrendInsights() {
  return (
    <section className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white px-6 py-16 shadow-sm lg:px-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
            Performance intelligence
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Screening momentum and service delivery uptick
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            Month-on-month trends illustrate accelerated screenings accompanied
            by stronger referral conversion and rapid scaling of telemedicine
            support. Districts can benchmark performance and align staffing and
            outreach accordingly.
          </p>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Highest monthly coverage
              </dt>
              <dd className="text-xl font-semibold text-slate-900">June</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Referral conversion
              </dt>
              <dd className="text-xl font-semibold text-slate-900">
                24.9% ↑
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Teleconsult scaling
              </dt>
              <dd className="text-xl font-semibold text-slate-900">+300%</dd>
            </div>
          </dl>
        </div>
        <div className="mt-8 w-full max-w-xl lg:mt-0">
          <div className="rounded-3xl bg-slate-900/5 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-700">
                Monthly service trends
              </h3>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full"
                    style={{ background: colors.screened }}
                  />
                  Screened (millions)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full"
                    style={{ background: colors.referrals }}
                  />
                  Referrals (millions)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full"
                    style={{ background: colors.teleConsults }}
                  />
                  Teleconsults (millions)
                </span>
              </div>
            </div>
            <div className="mt-6 w-full overflow-hidden rounded-2xl bg-white p-6 shadow-inner">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-56 w-full bg-slate-50"
              >
                <g className="stroke-slate-200">
                  {[0, 25, 50, 75, 100].map((value) => (
                    <line
                      key={value}
                      x1="0"
                      x2="100"
                      y1={value}
                      y2={value}
                      strokeWidth="0.3"
                    />
                  ))}
                </g>
                <g fill="none" strokeWidth="1.6">
                  <path
                    d={buildPath("screened")}
                    stroke={colors.screened}
                    strokeLinecap="round"
                  />
                  <path
                    d={buildPath("referrals")}
                    stroke={colors.referrals}
                    strokeLinecap="round"
                  />
                  <path
                    d={buildPath("teleConsults")}
                    stroke={colors.teleConsults}
                    strokeLinecap="round"
                  />
                </g>
                {performanceTrends.map((entry, index) => {
                  const x = (index / (performanceTrends.length - 1)) * 100;
                  return (
                    <g key={entry.month}>
                      <line
                        x1={x}
                        x2={x}
                        y1="0"
                        y2="100"
                        stroke="rgba(148, 163, 184, 0.2)"
                        strokeWidth="0.4"
                      />
                      <text
                        x={x}
                        y="105"
                        textAnchor="middle"
                        className="fill-slate-500 text-[3px]"
                      >
                        {entry.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {performanceTrends.map((entry) => (
                  <div key={entry.month}>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                      {entry.month}
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {entry.screened.toFixed(1)}M screened
                    </p>
                    <p className="text-xs text-slate-500">
                      {entry.referrals.toFixed(1)}M referrals ·{" "}
                      {entry.teleConsults.toFixed(1)}M tele
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
