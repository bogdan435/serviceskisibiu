export default function WhoIsItFor() {
  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.55em] text-gray-600">POTRIVIRE</p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Nu este pentru toată lumea.
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-xl font-medium text-white">
              Este potrivit pentru tine dacă:
            </h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>Vrei skiuri pregătite corect, nu doar ceruite</li>
              <li>Îți pasă de control și performanță</li>
              <li>Ai echipament bun și vrei să îl întreții corect</li>
              <li>Preferi un diagnostic înainte de intervenție</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-xl font-medium text-white">
              Probabil nu este pentru tine dacă:
            </h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>Cauți cea mai ieftină variantă</li>
              <li>Vrei doar o ceruire rapidă</li>
              <li>Compari doar prețuri, nu rezultat</li>
              <li>Vrei lucrări parțiale la cerere</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 max-w-xl">
          <p className="border-l border-white/30 pl-6 text-lg text-white">
            Dacă vrei un rezultat corect, lucrăm împreună. Dacă nu, e ok.
          </p>
        </div>
      </div>
    </section>
  );
}
