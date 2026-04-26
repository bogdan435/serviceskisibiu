export default function FinalSection() {
  return (
    <section className="border-t border-white/10 bg-[#0A0A0A] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.55em] text-gray-600">
            ÎNTREBĂRI FRECVENTE
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Clar înainte să ajungi.
          </h2>

          <div className="mt-16 space-y-10">
            <div>
              <h3 className="text-lg font-medium text-white">
                Pot cere doar ceruire?
              </h3>
              <p className="mt-3 text-gray-400">
                Nu. Fiecare pereche este evaluată înainte și lucrată complet.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white">
                De ce costă 100€?
              </h3>
              <p className="mt-3 text-gray-400">
                Pentru că nu este o intervenție rapidă. Este un proces complet,
                realizat manual, cu atenție la fiecare detaliu.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white">Cât durează?</h3>
              <p className="mt-3 text-gray-400">
                În funcție de stare, de obicei între 24 și 48 de ore.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white">
                Lucrați și snowboard?
              </h3>
              <p className="mt-3 text-gray-400">
                Nu. Ne concentrăm exclusiv pe skiuri.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Adu skiurile pentru diagnostic.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-gray-400 leading-relaxed">
            Le verificăm, îți spunem exact ce este de făcut și le pregătim
            complet.
          </p>

          <a
            href="tel:+407XXXXXXXX"
            className="mt-10 inline-block rounded-full bg-white px-10 py-4 text-black font-medium"
          >
            Sună acum
          </a>

          <p className="mt-6 text-sm text-gray-500">
            Fără programare online. Doar contact direct.
          </p>
        </div>
      </div>
    </section>
  );
}
