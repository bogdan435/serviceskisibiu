export default function WhyNotBasic() {
  return (
    <section className="relative border-t border-white/10 bg-[#0A0A0A] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <p className="text-xs tracking-[0.55em] text-gray-600">
              DIAGNOSTIC ÎNAINTE DE INTERVENȚIE
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Nu facem doar ceruire.
            </h2>
          </div>

          <div className="space-y-8">
            <p className="text-xl leading-relaxed text-gray-300">
              Când un client cere „doar ceruire”, problema reală poate fi în
              altă parte: talpa poate fi uscată, zgâriată, neuniformă sau
              canturile pot fi deja compromise.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm tracking-[0.25em] text-gray-500">
                  CERUIRE SIMPLĂ
                </p>
                <p className="mt-4 text-gray-400">
                  Poate masca temporar problema, dar nu corectează starea reală
                  a skiului.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm tracking-[0.25em] text-gray-500">
                  SERVICE COMPLET
                </p>
                <p className="mt-4 text-gray-400">
                  Începe cu verificare tehnică și se termină doar când skiul
                  este pregătit corect.
                </p>
              </div>
            </div>

            <p className="border-l border-white/30 pl-6 text-lg text-white">
              De aceea lucrăm doar complet, manual, după diagnostic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
