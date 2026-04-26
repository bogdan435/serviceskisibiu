export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-center px-6 pt-0">
      <div className="max-w-4xl -mt-10">
        <p className="mb-6 text-xs tracking-[0.6em] text-gray-600">
          PRECISION SKI LAB — SIBIU
        </p>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-white">
          Service Ski Premium în Sibiu
        </h1>

        <p className="mt-6 text-base md:text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
          Diagnostic tehnic și service complet A-Z realizat manual. Fără
          lucrări parțiale. Fără compromisuri.
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <a
            href="tel:+407XXXXXXXX"
            className="rounded-full bg-white px-8 py-3 text-black font-medium"
          >
            Sună acum
          </a>

          <a
            href="#proces"
            className="rounded-full border border-white/20 px-6 py-2 text-sm text-white hover:border-white"
          >
            Cum lucrăm
          </a>
        </div>
      </div>
    </section>
  );
}
