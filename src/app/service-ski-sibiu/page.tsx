import Link from "next/link";

export const metadata = {
  title: "Service ski Sibiu | Precision Ski Lab",
  description:
    "Service ski premium în Sibiu. Diagnostic tehnic, lucru manual și pregătire completă A-Z pentru skiuri.",
};

export default function ServiceSkiSibiuPage() {
  return (
    <main className="bg-[#0A0A0A] text-white">
      <section className="px-6 py-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs tracking-[0.55em] text-gray-600">
            SERVICE SKI SIBIU
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
            Service ski premium în Sibiu
          </h1>

          <p className="mt-8 text-lg leading-relaxed text-gray-400">
            Precision Ski Lab oferă service ski în Sibiu pentru clienți care vor
            un rezultat corect, nu o intervenție rapidă și superficială.
            Fiecare pereche este verificată tehnic și lucrată manual, în funcție
            de starea reală a tălpii și a canturilor.
          </p>

          <div className="mt-10">
            <a
              href="tel:+407XXXXXXXX"
              className="inline-block rounded-full bg-white px-8 py-3 font-medium text-black"
            >
              Sună pentru detalii
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Nu facem doar ceruire
          </h2>

          <p className="mt-6 leading-relaxed text-gray-400">
            În multe cazuri, clientul cere „doar ceruire”, dar problema reală
            poate fi alta: talpă uscată sau zgâriată, canturi tocite, zone
            neuniforme sau urme de uzură care afectează controlul pe pârtie.
          </p>

          <p className="mt-4 leading-relaxed text-gray-400">
            De aceea, service-ul începe cu diagnostic. Verificăm starea skiului
            înainte de orice intervenție și lucrăm complet, nu parțial.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Lucru manual pentru precizie
          </h2>

          <p className="mt-6 leading-relaxed text-gray-400">
            Nu lucrăm pe bandă și nu folosim un proces automat standardizat.
            Fiecare pereche de skiuri se uzează diferit, iar intervenția trebuie
            adaptată individual.
          </p>

          <p className="mt-4 leading-relaxed text-gray-400">
            Lucrul manual oferă control mai bun asupra detaliilor, finisaj mai
            atent și o pregătire mai precisă pentru comportamentul real al
            skiului pe zăpadă.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Ce include service-ul ski
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "Diagnostic tehnic",
              "Verificare talpă",
              "Verificare canturi",
              "Corecții necesare",
              "Finisaj manual",
              "Pregătire completă pentru pârtie",
            ].map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-gray-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Preț service ski
          </h2>

          <p className="mt-6 text-5xl font-semibold">100€</p>

          <p className="mt-4 leading-relaxed text-gray-400">
            Prețul este per pereche și reflectă timpul, atenția și lucrul manual
            necesar pentru un service complet. Nu oferim lucrări parțiale sau
            intervenții rapide de volum.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Întrebări frecvente
          </h2>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-lg font-medium">Pot cere doar ceruire?</h3>
              <p className="mt-3 text-gray-400">
                Nu. Ceruirea se face doar în cadrul unui service complet, după
                verificarea stării reale a skiului.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium">Cât durează service-ul?</h3>
              <p className="mt-3 text-gray-400">
                De regulă, între 24 și 48 de ore, în funcție de starea skiurilor
                și volumul de lucru.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium">Lucrați și snowboard?</h3>
              <p className="mt-3 text-gray-400">
                Nu. Precision Ski Lab se concentrează exclusiv pe skiuri.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-32 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight">
            Ai nevoie de service ski în Sibiu?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-gray-400">
            Adu skiurile pentru diagnostic. Le verificăm și îți spunem exact ce
            este de făcut.
          </p>

          <a
            href="tel:+407XXXXXXXX"
            className="mt-10 inline-block rounded-full bg-white px-10 py-4 font-medium text-black"
          >
            Sună acum
          </a>

          <div className="mt-12 flex justify-center gap-6 text-sm text-gray-500">
            <Link href="/ascutire-canturi-sibiu">Ascuțire canturi Sibiu</Link>
            <Link href="/ceruire-ski-sibiu">Ceruire ski Sibiu</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
