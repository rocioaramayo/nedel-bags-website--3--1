"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { products } from "@/lib/products"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ProductosPage() {
  const router = useRouter()
  const [filter, setFilter] = useState<string>("todos")
  const { addToCart } = useCart()
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set())

  const filteredProducts = filter === "todos" ? products : products.filter((product) => product.category === filter)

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
    <main className="min-h-screen">
      <Header />
      <section className="py-20 md:py-32 bg-background flex flex-col items-center justify-center">
        <div className="container px-4 md:px-6 flex flex-col items-center justify-center">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-balance">
              Catálogo de <span style={{ color: "#C59B73" }}>Productos</span>
            </h1>
            <p className="max-w-[700px] mx-auto text-muted-foreground text-lg text-pretty leading-relaxed">
              Explorá nuestra colección completa de mochilas y carteras con lonchera térmica integrada.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            <Button
              variant={filter === "todos" ? "default" : "outline"}
              onClick={() => setFilter("todos")}
              style={filter === "todos" ? { backgroundColor: "#C59B73", color: "#FAFAF8" } : {}}
            >
              Todos
            </Button>
            <Button
              variant={filter === "mochila" ? "default" : "outline"}
              onClick={() => setFilter("mochila")}
              style={filter === "mochila" ? { backgroundColor: "#C59B73", color: "#FAFAF8" } : {}}
            >
              Mochilas
            </Button>
            <Button
              variant={filter === "cartera" ? "default" : "outline"}
              onClick={() => setFilter("cartera")}
              style={filter === "cartera" ? { backgroundColor: "#C59B73", color: "#FAFAF8" } : {}}
            >
              Carteras
            </Button>
            <Button
              variant={filter === "tote" ? "default" : "outline"}
              onClick={() => setFilter("tote")}
              style={filter === "tote" ? { backgroundColor: "#C59B73", color: "#FAFAF8" } : {}}
            >
              Tote Bags
            </Button>
          </div>

          {/* Products Grid */}
          <div className="mx-auto w-full max-w-7xl grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="w-full overflow-hidden border-border/50 hover:shadow-lg transition-shadow flex flex-col cursor-pointer" onClick={() => router.push(`/productos/${product.id}`)}
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                  <Badge className="absolute top-4 right-4" style={{ backgroundColor: "#C59B73", color: "#111111" }}>
                    {product.badge}
                  </Badge>
                </div>
                <CardContent className="p-6 space-y-3 flex-1">
                  <h3 className="text-xl font-semibold">{product.name}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{product.description}</p>
                  <div className="text-2xl font-bold" style={{ color: "#C59B73" }}>
                    ${product.price.toLocaleString("es-AR")}
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex flex-col gap-2">
                  <Button
                    className="w-full hover:opacity-90"
                    style={{
                      backgroundColor: addedItems.has(product.id) ? "#15161A" : "#C59B73",
                      color: "#FAFAF8",
                    }}
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product) }}
                  >
                    {addedItems.has(product.id) ? "Agregado" : "Agregar al Carrito"}
                  </Button>
                  <Link href={`/productos/${product.id}`} className="w-full">
                    <Button variant="outline" className="w-full bg-transparent">
                      Ver Detalles
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}






