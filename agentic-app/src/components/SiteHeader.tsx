export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-slate-50/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-0">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-lg font-semibold text-white">
            NCD
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              NCD India Portal
            </p>
            <p className="text-xs text-slate-500">
              Ministry of Health &amp; Family Welfare
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 sm:flex">
          <a className="hover:text-slate-900" href="#indicators">
            Indicators
          </a>
          <a className="hover:text-slate-900" href="#programmes">
            Programmes
          </a>
          <a className="hover:text-slate-900" href="#knowledge">
            Knowledge Hub
          </a>
          <a className="hover:text-slate-900" href="#engagement">
            Engagements
          </a>
        </nav>
        <a
          href="#support"
          className="hidden items-center justify-center rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 sm:inline-flex"
        >
          Contact support
        </a>
      </div>
    </header>
  );
}
