import Image from "next/image"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--secondary)_1px,_transparent_1px)] bg-[length:40px_40px]" />
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-copper uppercase tracking-[0.3em] text-sm mb-6">
              Costume Design per Cinema e Teatro
            </p>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight mb-8 text-balance">
              <span className="italic text-copper-dark">L&apos;arte</span> di{" "}
              <span className="whitespace-nowrap">vestire il</span>{" "}
              <span className="italic text-copper-dark">personaggio</span>
            </h1>

            <p className="text-muted-foreground text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              Creo costumi che raccontano storie, trasformando visioni artistiche 
              in capi sartoriali che danno vita ai personaggi sullo schermo e sul palcoscenico.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#portfolio"
                className="px-8 py-4 bg-primary text-primary-foreground tracking-widest uppercase text-sm hover:bg-primary/90 transition-colors"
              >
                Scopri i Miei Lavori
              </Link>
              <Link
                href="#chi-siamo"
                className="px-8 py-4 border border-foreground/20 text-foreground tracking-widest uppercase text-sm hover:bg-foreground/5 transition-colors"
              >
                Chi Sono
              </Link>
            </div>
          </div>

          {/* Right - Logo Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative flex flex-col items-center">
              <div className="absolute -inset-4 bg-copper/20 blur-3xl rounded-full" />
              {/* Manichino e pellicola - solo questa parte gira */}
              <div className="relative w-[400px] h-[350px] overflow-hidden">
                <Image
                  src="/images/logo.jpeg"
                  alt="Atelier del Personaggio - Costume Design"
                  width={500}
                  height={500}
                  className="relative object-contain object-top animate-logo scale-125 -translate-y-[5%]"
                  priority
                />
              </div>
              {/* Testo del logo - statico */}
              <p className="font-serif italic text-3xl md:text-4xl text-foreground tracking-wide -mt-4">
                Atelier del personaggio
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scorri</span>
          <ArrowDown size={20} />
        </div>
      </div>
    </section>
  )
}
