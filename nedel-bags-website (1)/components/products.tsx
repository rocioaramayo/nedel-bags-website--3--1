"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const products = [
  {
    id: "mochila-nedel",
    name: "Mochila Nedel",
    description:
      "Diseñada para acompañarte en la rutina universitaria o laboral, la Mochila Nedel combina practicidad, seguridad y diseño moderno.",
    price: 85000,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagen%20de%20WhatsApp%202025-10-26%20a%20las%2018.00.46_8f4d9c5d-0PVNOlMCfzzJoR3P8zFbJEcALA1mZI.jpg",
    badge: "Más Vendida",
    category: "mochila",
  },
  {
    id: "cartera-nedel",
    name: "Cartera Nedel",
    description:
      "La Cartera Nedel combina elegancia y funcionalidad en un diseño compacto y versátil. Ideal para estudiantes y jóvenes profesionales.",
    price: 82500,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MrgALxtG2ViGDX0f5bieHT8SGIvlyw.png",
    badge: "Nuevo",
    category: "cartera",
  },
]

export function Products() {
  const router = useRouter()
  const { addToCart } = useCart()
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set())

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category,
    })

    setAddedItems((prev) => new Set(prev).add(product.id))
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    }, 2000)
  }

  return (
    <section id="productos" className="py-20 md:py-32 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            Nuestros <span style={{ color: "#C59B73" }}>Productos</span>
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground text-lg text-pretty leading-relaxed">
            Descubrí la colección completa de mochilas y carteras diseñadas para tu estilo de vida.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden border-border/50 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push(`/productos/${product.id}`)}>
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
                <Badge className="absolute top-4 right-4" style={{ backgroundColor: "#C59B73", color: "#15161A" }}>
                  {product.badge}
                </Badge>
              </div>
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                <div className="text-2xl font-bold pt-2" style={{ color: "#C59B73" }}>
                  ${product.price.toLocaleString("es-AR")}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex gap-2">
                <Link href={`/productos/${product.id}`} className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Ver Detalles
                  </Button>
                </Link>
                <Button
                  className="flex-1 hover:opacity-90"
                  style={{ backgroundColor: addedItems.has(product.id) ? "#C59B73" : "#15161A", color: "#FAFAF8" }}
                  onClick={(e) => { e.stopPropagation(); handleAddToCart(product) }}
                >
                  {addedItems.has(product.id) ? "Agregado" : "Agregar"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}



