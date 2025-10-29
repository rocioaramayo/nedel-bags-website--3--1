import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-32"
      style={{ backgroundImage: "url('/banneherp.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      <div className="relative container px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-balance">
                Tu día organizado, <span style={{ color: "#C59B73" }}>tu estilo definido</span>
              </h1>
              <p className="max-w-[600px] text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] text-lg md:text-xl text-pretty leading-relaxed">
                Mochilas y carteras innovadoras con lonchera térmica integrada. Diseñadas para estudiantes y
                profesionales que no comprometen estilo por funcionalidad.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/productos">
                <Button
                  size="lg"
                  className="text-base bg-black/90 text-white hover:bg-black border border-white/20 shadow-lg shadow-black/30"
                  
                >
                  Ver Productos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="#nosotros">
                <Button size="lg" variant="outline" className="text-base bg-transparent border-white/70 text-white hover:bg-white/10 hover:text-white">
                  Conocer Más
                </Button>
              </a>
            </div>
          </div>
          <div className="relative hidden lg:block" />
        </div>
      </div>
    </section>
  )
}



