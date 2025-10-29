import { Card, CardContent } from "@/components/ui/card"
import { Snowflake, Lock, Laptop, Droplet, Package, Leaf } from "lucide-react"

const features = [
  {
    icon: Snowflake,
    title: "Lonchera Térmica",
    description:
      "Compartimento inferior con aislante térmico desmontable que mantiene tus alimentos frescos todo el día.",
  },
  {
    icon: Lock,
    title: "Bolsillos Antirrobo",
    description: "Compartimentos ocultos estratégicamente ubicados para mayor seguridad en transporte público.",
  },
  {
    icon: Laptop,
    title: "Espacio para Laptop",
    description: "Compartimento reforzado especialmente diseñado para proteger tu notebook de hasta 15 pulgadas.",
  },
  {
    icon: Droplet,
    title: "Material Impermeable",
    description: "Protección total contra la lluvia para mantener tus pertenencias siempre secas y seguras.",
  },
  {
    icon: Package,
    title: "Súper Organizada",
    description: "Múltiples bolsillos y separadores para mantener todo en su lugar: botella, documentos, accesorios.",
  },
  {
    icon: Leaf,
    title: "Sustentable",
    description: "Fabricadas con retazos reutilizables y packaging ecológico. Compromiso con el medio ambiente.",
  },
]

export function Features() {
  return (
    <section id="caracteristicas" className="py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            Diseñadas para tu <span style={{ color: "#C59B73" }}>rutina diaria</span>
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground text-lg text-pretty leading-relaxed">
            Cada detalle pensado para combinar funcionalidad, seguridad y estilo en un solo producto.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(197, 155, 115, 0.1)" }}
                >
                  <feature.icon className="h-6 w-6" style={{ color: "#C59B73" }} />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
