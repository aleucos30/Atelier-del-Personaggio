"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Servizi", href: "#servizi" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Chi è Assia", href: "#chi-siamo" },
  { label: "Contatti", href: "#contatti" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" style={{ perspective: '1000px' }}>
            {/* Solo manichino che gira */}
            <div className="w-[50px] h-[45px] overflow-hidden">
              <Image
                src="/images/logo.jpeg"
                alt="Atelier del Personaggio"
                width={60}
                height={60}
                className="object-contain object-top scale-125 -translate-y-[5%] transition-all duration-700 ease-in-out group-hover:rotate-y-180 group-hover:drop-shadow-[0_0_15px_oklch(0.60_0.14_50/0.4)]"
                style={{ transformStyle: 'preserve-3d' }}
              />
            </div>
            {/* Testo statico */}
            <span className="font-serif italic text-lg text-foreground hidden sm:inline">Atelier del personaggio</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-foreground/80 hover:text-foreground transition-colors text-lg tracking-wide"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#contatti"
            className="hidden md:inline-flex px-6 py-2.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors"
          >
            Prenota una Consulenza
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/50 pt-4">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-foreground/80 hover:text-foreground transition-colors text-lg tracking-wide block py-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#contatti"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex px-6 py-2.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors mt-2"
                >
                  Prenota una Consulenza
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
