const questions = [
  {
    q: "Pot cere doar ceruire?",
    a: "Nu. Lucrăm doar după diagnostic și doar complet. Că o pereche are nevoie de ceruire, canturi sau corecții se stabilește după verificare.",
  },
  {
    q: "De ce costă 100 €?",
    a: "Pentru că nu este o lucrare rapidă de volum. Fiecare pereche este verificată, lucrată manual și finisată complet pentru precizie și performanță.",
  },
  {
    q: "Lucrați cu snowboard?",
    a: "Nu. Ne concentrăm exclusiv pe skiuri.",
  },
  {
    q: "Folosiți mașini automate?",
    a: "Nu. Service-ul este realizat manual, pentru control mai bun și adaptare la starea fiecărei perechi.",
  },
];

export default function FAQ() {
  return (
    <section className="border-t border-gray-800 bg-neutral-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-semibold">
          Întrebări frecvente
        </h2>

        <div className="mt-12 space-y-6">
          {questions.map((item) => (
            <div key={item.q} className="border-b border-gray-800 pb-6">
              <h3 className="text-lg font-semibold">{item.q}</h3>
              <p className="mt-3 text-gray-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
