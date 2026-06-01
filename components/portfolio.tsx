"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const categories = ["Tutti", "Cinema", "Teatro", "Televisione", "Spot"]

const portfolioItems = [
  {
    id: 1,
    title: "Anime Trasparenti",
    category: "Cinema",
    year: "2026",
    role: "Aiuto Costumista",
    production: "Alcion Srl",
    description: "Creazione della continuity, ricerca iconografica, sourcing e shopping, gestione dei noleggi, organizzazione della sartoria e fitting, gestione tintorie e invecchiamenti.",
    image: null,
  },
  {
    id: 2,
    title: "Storia d'amore di un uomo che balla",
    category: "Cinema",
    year: "2025/2026",
    role: "Seconda Assistente Costumista",
    production: "Quality Film Srl / Tramp Ltd",
    description: "Spoglio della sceneggiatura, creazione della continuity, ricerca iconografica, sourcing e shopping, organizzazione della sartoria e fitting, amministrazione e budget.",
    image: null,
  },
  {
    id: 3,
    title: "Pink Floyd - The Wall",
    category: "Teatro",
    year: "2025",
    role: "Direzione Artistica Costumi",
    production: "Fabula Pictures",
    description: "Direzione artistica costumi in scena. Messa in scena e manutenzione dei costumi durante lo spettacolo teatrale.",
    image: null,
  },
  {
    id: 4,
    title: "Il Filo Rosso Invisibile",
    category: "Cinema",
    year: "2025",
    role: "Assistente Costumista",
    production: "Sly Production",
    description: "Spoglio della sceneggiatura, creazione della continuity, ricerca iconografica, schede costume, campionature, amministrazione e budget.",
    image: null,
  },
  {
    id: 5,
    title: "Star Casinò - Spot con Lino Banfi",
    category: "Spot",
    year: "2025",
    role: "Assistente Costumista",
    production: "The Unknown Creation Srl",
    description: "Cura della vestizione di Lino Banfi, ricerca iconografica, sourcing e shopping, model graphic design.",
    image: null,
  },
  {
    id: 6,
    title: "Fragili 2",
    category: "Televisione",
    year: "2024",
    role: "Wardrobe Supervisor",
    production: "Sunshine Production",
    description: "Coordinamento team, distribuzione del carico in base all'ODG, controllo della continuity e documentazione, gestione del flusso del set, gestione budget operativo.",
    image: "/images/portfolio/fragili.jpeg",
  },
  {
    id: 7,
    title: "Arsa",
    category: "Cinema",
    year: "2023/2024",
    role: "Assistente Costumista",
    production: "Co-Rent Srl / Alcion Srl",
    description: "Spoglio della sceneggiatura, creazione della continuity, ricerca iconografica, gestione tintorie e invecchiamenti, logistica trasporti.",
    image: "/images/portfolio/arsa.jpeg",
  },
  {
    id: 8,
    title: "Per un Nuovo Domani",
    category: "Cinema",
    year: "2023",
    role: "Assistente Costumista",
    production: "Rai Fiction / Alfea Cinematografica",
    description: "Cura dei rapporti con gli attori, spoglio della sceneggiatura, creazione della continuity, ricerca iconografica, campionature.",
    image: "/images/portfolio/per-un-nuovo-domani.jpeg",
  },
  {
    id: 9,
    title: "Gormiti - The New Era",
    category: "Televisione",
    year: "2023",
    role: "Aiuto Costumista",
    production: "Rainbow Spa",
    description: "Sourcing e shopping, gestione dei noleggi, organizzazione della sartoria e fitting, inventory management, logistica trasporti.",
    image: "/images/portfolio/gormiti.jpeg",
  },
  {
    id: 10,
    title: "L'ombra di Caravaggio",
    category: "Cinema",
    year: "2020",
    role: "Aiuto Costumista",
    production: "Goldenart Production",
    description: "Supervisione estetica sul set, final touch, vestizione comparse, fitting ruoli minori, monitoraggio delle varianti.",
    image: "/images/portfolio/ombra-di-caravaggio.jpeg",
  },
  {
    id: 11,
    title: "Occhiali Neri",
    category: "Cinema",
    year: "2021",
    role: "Aiuto Costumista",
    production: "Urania Pictures",
    description: "Supervisione estetica sul set, final touch, vestizione comparse, fitting ruoli minori, supporto alla ricerca di fornitori.",
    image: null,
  },
  {
    id: 12,
    title: "I Cavalieri di Castelcorvo",
    category: "Televisione",
    year: "2019/2020",
    role: "Aiuto Costumista",
    production: "Stand by Me - Disney+",
    description: "Supervisione estetica sul set, final touch, vestizione comparse, fitting ruoli minori, monitoraggio delle varianti.",
    image: "/images/portfolio/cavalieri-castelcorvo.jpeg",
  },
  {
    id: 13,
    title: "Uomo di Fumo",
    category: "Cinema",
    year: "2022",
    role: "Costumista",
    production: "Cinemusa / 17Producciones / Rai Cinema",
    description: "Film diretto da Giovanni Soldati con Selene Caramazza, Marco Valerio Montesano, Stefano Santospago e la partecipazione straordinaria di Stefania Sandrelli.",
    image: "/images/portfolio/uomo-di-fumo.jpeg",
  },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tutti")
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

  const filteredItems = activeCategory === "Tutti"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-secondary uppercase tracking-[0.3em] text-sm mb-4">
            Portfolio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            I miei <span className="italic">lavori</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Una selezione delle collaborazioni più significative 
            nel mondo del cinema, teatro e televisione.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 text-sm tracking-widest uppercase transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "border border-border hover:border-secondary text-foreground/70 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-[4/5] bg-muted overflow-hidden text-left transition-all duration-300 hover:scale-[1.02]"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-copper/20 to-primary/30" />
              )}
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent">
                <span className="text-copper text-xs tracking-widest uppercase mb-2">
                  {item.category} — {item.year}
                </span>
                <h3 className="font-serif text-2xl text-primary-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm mb-1">
                  {item.role}
                </p>
                <p className="text-primary-foreground/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.production}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 bg-primary/90 flex items-center justify-center p-6"
          onClick={() => setSelectedItem(null)}
        >
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-6 text-primary-foreground hover:text-secondary transition-colors"
            aria-label="Chiudi"
          >
            <X size={32} />
          </button>
          
          <div 
            className="bg-card max-w-2xl w-full p-10 text-card-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-secondary text-xs tracking-widest uppercase">
              {selectedItem.category} — {selectedItem.year}
            </span>
            <h3 className="font-serif text-4xl mt-3 mb-2">{selectedItem.title}</h3>
            <p className="text-secondary font-medium mb-2">{selectedItem.role}</p>
            <p className="text-muted-foreground text-sm mb-6">{selectedItem.production}</p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {selectedItem.description}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
