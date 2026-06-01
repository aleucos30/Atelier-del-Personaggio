import Image from "next/image"

const stats = [
  { value: "10+", label: "Anni di Esperienza" },
  { value: "30+", label: "Produzioni" },
  { value: "Cinema", label: "Teatro & TV" },
  { value: "2015", label: "Anno di Inizio" },
]

export function About() {
  return (
    <section id="chi-siamo" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary/5 -rotate-3" />
            <div className="relative bg-muted aspect-[4/5] flex items-center justify-center">
              <Image
                src="/images/logo.jpeg"
                alt="Atelier del Personaggio di Assia Dellerba"
                width={400}
                height={500}
                className="object-contain p-8"
              />
            </div>
          </div>

          {/* Content Side */}
          <div>
            <p className="text-secondary uppercase tracking-[0.3em] text-sm mb-4">
              Chi è Assia
            </p>
            <h2 className="font-serif text-4xl md:text-5xl mb-8">
              Passione e <span className="italic">artigianato</span>
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                <strong className="text-foreground">Assia Dellerba</strong> è una costumista 
                professionista con formazione in Fashion Design e specializzazione in costume 
                per cinema, televisione e teatro, conseguita presso l&apos;Associazione Scenografi 
                Costumisti e Arredatori.
              </p>
              <p>
                Dal 2015, quando ha debuttato con il musical &quot;La Bella e la Bestia&quot;, 
                ha collaborato con le più importanti produzioni italiane: da Rai Fiction a 
                Cattleya, da Stand by Me a Rainbow Spa, lavorando su set prestigiosi come 
                &quot;L&apos;ombra di Caravaggio&quot;, &quot;Occhiali neri&quot;, &quot;Lamborghini - The man behind 
                The legend&quot; e la serie Disney+ &quot;I Cavalieri di Castelcorvo&quot;.
              </p>
              <p>
                Le sue competenze spaziano dalla ricerca iconografica alla sartoria, 
                dalla gestione del budget alla supervisione sul set, con una padronanza 
                completa del processo creativo: spoglio della sceneggiatura, continuity, 
                fitting, invecchiamenti e gestione della logistica costumi.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-8 flex flex-wrap gap-2">
              {["Ricerca Iconografica", "Sartoria", "Continuity", "Fitting", "Budget Management", "Illustrator", "Procreate"].map((skill) => (
                <span key={skill} className="px-3 py-1 text-sm border border-border text-muted-foreground">
                  {skill}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-border">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-serif text-4xl text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
