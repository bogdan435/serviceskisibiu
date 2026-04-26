export default function Process() {
  return (
    <section id="proces" className="border-t border-white/10 bg-[#0A0A0A] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.55em] text-gray-600">
            PROCESUL NOSTRU
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Control total, de la diagnostic la finisaj.
          </h2>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-sm text-gray-500">01</p>

            <h3 className="text-xl font-medium text-white">
              Diagnostic tehnic
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Verificăm talpa, canturile și uzura reală. Nu lucrăm pe
              presupuneri.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-gray-500">02</p>

            <h3 className="text-xl font-medium text-white">Lucru manual</h3>

            <p className="text-gray-400 leading-relaxed">
              Fiecare intervenție este realizată manual, pentru precizie și
              control asupra fiecărui detaliu.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-gray-500">03</p>

            <h3 className="text-xl font-medium text-white">
              Finisaj complet
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Skiul este livrat pregătit pentru pârtie, nu parțial, nu
              aproximativ.
            </p>
          </div>
        </div>

        <div className="mt-20 max-w-xl">
          <p className="border-l border-white/30 pl-6 text-lg text-white">
            Nu optimizăm pentru viteză. Optimizăm pentru rezultat.
          </p>
        </div>
      </div>
    </section>
  );
}
