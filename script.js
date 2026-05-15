import { useState } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button";

const articles = [ { id: 1, title: "5 étirements essentiels pour soulager les lombaires", image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80", content: `Les douleurs lombaires sont souvent liées à une raideur des muscles du bas du dos et des hanches.

1. Étirement du psoas : en position de fente, avancez doucement le bassin.


2. Genoux-poitrine : allongé sur le dos.


3. Chat-vache : mobilité de la colonne.


4. Rotation lombaire : relâche les tensions.


5. Posture de l’enfant : détente globale.



Réalisez chaque étirement lentement, sans douleur.}, { id: 2, title: "Pourquoi les lombaires se bloquent ?", image: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1200&q=80", content:Les lombalgies mécaniques proviennent souvent :

posture assise prolongée

manque de mobilité des hanches

faiblesse des muscles profonds

stress et tensions musculaires


Comprendre la cause permet de mieux cibler les étirements adaptés.}, { id: 3, title: "Routine quotidienne de 10 minutes", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80", content:Une routine simple peut réduire les douleurs :

Matin : mobilisation douce (chat-vache, rotations) Midi : psoas + ischios Soir : relâchement global + respiration

La régularité est plus importante que l’intensité.}, { id: 4, title: "Erreurs à éviter en cas de lombalgie", image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80", content:- Forcer sur un étirement douloureux

Négliger le gainage profond

Rester immobile trop longtemps

Mouvements brusques


Les étirements doivent rester progressifs.` } ];

export default function StretchingSite() { const [selected, setSelected] = useState(null);

return ( <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 font-sans"> {/* HEADER */} <header className="bg-white shadow-sm sticky top-0 z-10"> <div className="max-w-6xl mx-auto p-4 flex items-center justify-between"> <h1 className="text-2xl font-bold text-blue-700 tracking-tight"> LombaireFlow </h1> <p className="text-sm text-gray-500"> Étirements & santé du dos </p> </div> </header>

{/* HERO */}
  <section className="max-w-6xl mx-auto p-6">
    <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col md:flex-row items-center gap-6">
      <div className="flex-1">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Soulage tes douleurs lombaires naturellement
        </h2>
        <p className="text-gray-600">
          Des étirements simples, validés et efficaces pour améliorer ta mobilité et réduire les tensions du bas du dos.
        </p>
      </div>
      <img
        src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80"
        className="w-full md:w-72 rounded-xl object-cover"
      />
    </div>
  </section>

  {/* CONTENT */}
  <main className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
    {/* LIST */}
    <div className="space-y-4">
      {articles.map((a) => (
        <Card
          key={a.id}
          className="cursor-pointer hover:shadow-lg transition rounded-xl overflow-hidden"
          onClick={() => setSelected(a)}
        >
          <img src={a.image} className="h-32 w-full object-cover" />
          <CardContent className="p-4">
            <h2 className="font-semibold text-gray-800">
              {a.title}
            </h2>
          </CardContent>
        </Card>
      ))}
    </div>

    {/* ARTICLE VIEW */}
    <div className="md:col-span-2">
      <Card className="min-h-[500px] rounded-2xl shadow-md">
        <CardContent className="p-6">
          {selected ? (
            <>
              <img
                src={selected.image}
                className="w-full h-56 object-cover rounded-xl mb-4"
              />
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                {selected.title}
              </h2>
              <pre className="whitespace-pre-wrap text-gray-700 leading-relaxed font-sans">
                {selected.content}
              </pre>
              <Button
                className="mt-6 bg-blue-600 hover:bg-blue-700"
                onClick={() => setSelected(null)}
              >
                Retour aux articles
              </Button>
            </>
          ) : (
            <p className="text-gray-500">
              Sélectionne un article pour commencer.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  </main>

  {/* FOOTER */}
  <footer className="text-center p-6 text-sm text-gray-500">
    LombaireFlow © {new Date().getFullYear()} — Bien-être du dos
  </footer>
</div>

); }