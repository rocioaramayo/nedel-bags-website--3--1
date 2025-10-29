import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            ¿Listo para organizar tu día con <span style={{ color: "#C59B73" }}>estilo</span>?
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl text-pretty leading-relaxed">
            Unite a miles de estudiantes y profesionales que ya confían en Nedel Bags. Envíos a todo el país y 10% OFF
            en tu primera compra.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/productos">
              <Button
                size="lg"
                className="hover:opacity-90 text-base"
                style={{ backgroundColor: "#15161A", color: "#FAFAF8" }}
              >
                Comprar Ahora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/productos">
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                Ver Catálogo Completo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
