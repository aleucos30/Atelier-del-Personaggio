import { Film, Theater, Tv, Sparkles, Scissors, Users } from "lucide-react"

const services = [
  {
    icon: Film,
    title: "Cinema",
    description: "Costumi su misura per produzioni cinematografiche di ogni genere, dal dramma storico al contemporaneo.",
  },
  {
    icon: Theater,
    title: "Teatro",
    description: "Creazioni sartoriali per rappresentazioni teatrali, opere liriche e spettacoli di danza.",
  },
  {
    icon: Tv,
    title: "Televisione",
    description: "Costumi per serie TV, documentari e produzioni televisive di alta qualità.",
  },
  {
    icon: Sparkles,
    title: "Costumi d'Epoca",
    description: "Ricerche storiche approfondite e ricostruzioni fedeli di abiti di ogni epoca.",
  },
  {
    icon: Scissors,
    title: "Sartoria",
    description: "Lavorazione artigianale con tecniche tradizionali e materiali di prima qualità.",
  },
  {
    icon: Users,
    title: "Consulenza",
    description: "Supporto creativo dalla pre-produzione al set, in stretta collaborazione con registi e attori.",
  },
]

export function Services() {
  return (
    <section id="servizi" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-secondary uppercase tracking-[0.3em] text-sm mb-4">
            I Nostri Servizi
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Dalla visione alla <span className="italic">realtà</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Offriamo un servizio completo di costume design, dalla ricerca iniziale 
            alla realizzazione finale, con cura artigianale per ogni dettaglio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 border border-border/50 hover:border-secondary/50 transition-all duration-300 hover:bg-background"
            >
              <service.icon className="w-10 h-10 text-secondary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
