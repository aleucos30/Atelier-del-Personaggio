import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

const footerLinks = [
  {
    title: "Navigazione",
    links: [
      { label: "Servizi", href: "#servizi" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Chi è Assia", href: "#chi-siamo" },
      { label: "Contatti", href: "#contatti" },
    ],
  },
  {
    title: "Servizi",
    links: [
      { label: "Cinema", href: "#servizi" },
      { label: "Teatro", href: "#servizi" },
      { label: "Televisione", href: "#servizi" },
      { label: "Spot Pubblicitari", href: "#servizi" },
    ],
  },
  {
    title: "Contatti",
    links: [
      { label: "+39 333 937 7491", href: "tel:+393339377491" },
      { label: "WhatsApp", href: "https://wa.me/393339377491" },
      { label: "Email", href: "mailto:atelierdelpersonaggio26@gmail.com" },
    ],
  },
]

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/atelierdelpersonaggio", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/atelierdelpersonaggio", label: "Facebook" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.jpeg"
                alt="Atelier del Personaggio di Assia Dellerba"
                width={120}
                height={120}
                className="object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-primary-foreground/70 leading-relaxed max-w-sm mb-6">
              Costume design per cinema, teatro e televisione. 
              Dove l&apos;artigianato incontra l&apos;arte.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 border border-primary-foreground/20 hover:border-secondary hover:text-secondary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm uppercase tracking-widest mb-4">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/70 hover:text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            &copy; {new Date().getFullYear()} Atelier del Personaggio di Assia Dellerba. Tutti i diritti riservati.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            Santa Flavia (PA), Italia
          </p>
        </div>
      </div>
    </footer>
  )
}
