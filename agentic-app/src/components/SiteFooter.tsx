export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-0">
        <div>
          <p className="font-semibold text-slate-700">
            National NCD Portal · MoHFW
          </p>
          <p className="text-xs">
            Strengthening prevention, early detection, treatment, and
            surveillance of non-communicable diseases across India.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          <span>Data privacy</span>
          <span>Accessibility</span>
          <span>Terms</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
