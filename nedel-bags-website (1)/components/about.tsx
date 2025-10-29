import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Heart } from "lucide-react"

export function About() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
                Nacimos de una <span style={{ color: "#C59B73" }}>necesidad real</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Somos un grupo de estudiantes universitarios que identificamos un problema común: la falta de espacio
                práctico para llevar alimentos a la facultad sin sacrificar organización ni estilo.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Así nació Nedel Bags, diseñando productos que realmente resuelven las necesidades de estudiantes y
                profesionales que pasan todo el día fuera de casa.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              <Card className="border-border/50">
                <CardContent className="p-6 space-y-2">
                  <Users className="h-8 w-8 mb-2" style={{ color: "#C59B73" }} />
                  <div className="text-2xl font-bold">5.000+</div>
                  <div className="text-sm text-muted-foreground">Clientes Felices</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-6 space-y-2">
                  <Target className="h-8 w-8 mb-2" style={{ color: "#C59B73" }} />
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-sm text-muted-foreground">Argentino</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-6 space-y-2">
                  <Heart className="h-8 w-8 mb-2" style={{ color: "#C59B73" }} />
                  <div className="text-2xl font-bold">4.8/5</div>
                  <div className="text-sm text-muted-foreground">Valoración</div>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fJybZmq2rf5eUB8MkYMir3OK24MZZk.png"
                alt="Estudiantes de UADE con productos Nedel Bags"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
