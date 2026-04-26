export default function PremiumService() {
  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            <p className="text-xs tracking-[0.55em] text-gray-600">
              SERVICE PREMIUM A–Z
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              O singură lucrare. Completă.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
              Nu oferim pachete multiple și nu lucrăm parțial. Fiecare pereche
              este verificată, lucrată manual și livrată pregătită complet
              pentru pârtie.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm tracking-[0.25em] text-gray-500">
                  INCLUDE
                </p>
                <ul className="mt-5 space-y-3 text-gray-400">
                  <li>Diagnostic tehnic</li>
                  <li>Verificare talpă și canturi</li>
                  <li>Corecții necesare</li>
                  <li>Finisaj manual</li>
                  <li>Pregătire completă</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm tracking-[0.25em] text-gray-500">
                  NU INCLUDE
                </p>
                <ul className="mt-5 space-y-3 text-gray-400">
                  <li>Lucrări parțiale</li>
                  <li>„Doar ceruire”</li>
                  <li>Proces automat</li>
                  <li>Service de volum</li>
                  <li>Compromisuri</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
            <p className="text-xs tracking-[0.45em] text-gray-500">PREȚ</p>

            <div className="mt-8">
              <span className="text-7xl font-semibold tracking-tight text-white">
                100€
              </span>
              <p className="mt-3 text-gray-500">per pereche</p>
            </div>

            <p className="mt-8 text-gray-400 leading-relaxed">
              Prețul reflectă timpul, atenția și lucrul manual necesar pentru
              un rezultat corect.
            </p>

            <a
              href="tel:+407XXXXXXXX"
              className="mt-10 inline-block rounded-full bg-white px-8 py-3 font-medium text-black"
            >
              Sună pentru detalii
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
