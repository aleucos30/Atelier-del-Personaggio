"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Send } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Atelier",
    value: "Via R. Sanzio 67, Santa Flavia (PA)",
  },
  {
    icon: Phone,
    label: "Telefono / WhatsApp",
    value: "+39 333 937 7491",
    href: "https://wa.me/393339377491",
  },
  {
    icon: Mail,
    label: "Email",
    value: "atelierdelpersonaggio26@gmail.com",
    href: "mailto:atelierdelpersonaggio26@gmail.com",
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", phone: "", projectType: "", message: "" })
  }

  return (
    <section id="contatti" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-secondary uppercase tracking-[0.3em] text-sm mb-4">
            Contatti
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Parliamo del tuo <span className="italic">progetto</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sono sempre interessata a nuove collaborazioni. 
            Raccontami la tua visione e scopri come posso dar vita ai tuoi personaggi.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl mb-8">Informazioni di Contatto</h3>
            
            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10">
                    <item.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wide mb-1">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a 
                        href={item.href}
                        className="text-foreground hover:text-secondary transition-colors"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-foreground">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-primary text-primary-foreground">
              <h4 className="font-serif text-xl mb-4">Contattami su WhatsApp</h4>
              <p className="text-primary-foreground/80 leading-relaxed mb-4">
                Per una risposta rapida, puoi contattarmi direttamente su WhatsApp 
                per discutere del tuo progetto.
              </p>
              <a
                href="https://wa.me/393339377491"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-secondary text-secondary-foreground tracking-widest uppercase text-sm hover:bg-secondary/90 transition-colors"
              >
                Scrivi su WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-serif text-2xl mb-8">Richiedi un Preventivo</h3>
            
            {isSubmitted ? (
              <div className="p-10 bg-muted text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="font-serif text-2xl mb-4">Messaggio Inviato</h4>
                <p className="text-muted-foreground">
                  Grazie per avermi contattato. Ti risponderò il prima possibile.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2 border border-border hover:border-secondary text-sm tracking-widest uppercase transition-colors"
                >
                  Invia un altro messaggio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm uppercase tracking-wide mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border focus:border-secondary outline-none transition-colors"
                      placeholder="Il tuo nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-wide mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border focus:border-secondary outline-none transition-colors"
                      placeholder="La tua email"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm uppercase tracking-wide mb-2">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border focus:border-secondary outline-none transition-colors"
                      placeholder="Il tuo numero"
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-wide mb-2">
                      Tipo di Progetto *
                    </label>
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border focus:border-secondary outline-none transition-colors"
                    >
                      <option value="">Seleziona...</option>
                      <option value="cinema">Cinema</option>
                      <option value="teatro">Teatro</option>
                      <option value="televisione">Televisione</option>
                      <option value="spot">Spot Pubblicitario</option>
                      <option value="altro">Altro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm uppercase tracking-wide mb-2">
                    Messaggio *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-border focus:border-secondary outline-none transition-colors resize-none"
                    placeholder="Raccontami del tuo progetto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground tracking-widest uppercase text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Invio in corso..." : "Invia Richiesta"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
