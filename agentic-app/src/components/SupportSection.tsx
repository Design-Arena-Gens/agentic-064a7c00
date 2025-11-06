import { supportContacts } from "@/data/ncd";

export function SupportSection() {
  return (
    <section id="support" className="bg-slate-100 py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:px-0">
        <div className="max-w-md space-y-3 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">
            Dedicated support
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Connect with the NCD programme team
          </h2>
          <p className="text-sm text-slate-600">
            Strategic guidance, data operations assistance, and technology
            enablement to help you deliver comprehensive NCD care.
          </p>
        </div>
        <div className="grid flex-1 gap-6 sm:grid-cols-3">
          {supportContacts.map((contact) => (
            <article
              key={contact.title}
              className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                {contact.title}
              </h3>
              <p className="text-lg font-semibold text-slate-900">
                {contact.contact}
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                {contact.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
