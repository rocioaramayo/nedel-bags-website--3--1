"use client"

import { notFound } from "next/navigation"
import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const product = products.find((p) => p.id === id)
  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 md:px-6 py-8 md:py-12 max-w-7xl mx-auto">
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a productos
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 mb-16">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" />
            {product.badge && (
              <Badge
                className="absolute top-4 right-4 text-sm px-3 py-1"
                style={{ backgroundColor: "#C59B73", color: "#15161A" }}
              >
                {product.badge}
              </Badge>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{product.name}</h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="border-y py-6">
              <div className="text-4xl md:text-5xl font-bold" style={{ color: "#C59B73" }}>
                ${product.price.toLocaleString("es-AR")}
              </div>
            </div>

            {product.colors && product.colors.length > 0 && (
              <div className="space-y-3">
                <label className="text-sm font-medium">Color</label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-5 py-2 border-2 rounded-lg hover:border-[#C59B73] transition-colors text-sm"
                      style={{ borderColor: color === "Negro" ? "#C59B73" : "#E5E5E5" }}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1 h-12 text-base hover:opacity-90 transition-opacity"
                style={{ backgroundColor: isAdded ? "#C59B73" : "#15161A", color: "#FAFAF8" }}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {isAdded ? "Agregado!" : "Agregar al Carrito"}
              </Button>
              <Link href="/carrito" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full h-12 text-base border-2 hover:bg-[#C59B73] hover:text-white transition-colors bg-transparent"
                  style={{ borderColor: "#C59B73", color: "#15161A" }}
                >
                  Comprar Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {product.gallery && product.gallery.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Galería</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.gallery.map((item, idx) => (
                <div key={idx} className="overflow-hidden rounded-xl bg-muted">
                  <img
                    src={item.src}
                    alt={`${product.name} - ${item.label ?? "imagen"}`}
                    className="h-full w-full object-cover"
                  />
                  {item.label && (
                    <div className="px-3 py-2 text-sm text-muted-foreground">{item.label}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {product.features && (
          <div className="mb-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Características</h2>
            <ul className="space-y-3">
              {product.features.map((feature, index) => (
                <li key={index} className="text-muted-foreground leading-relaxed">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.specifications && (
          <div className="mb-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Especificaciones</h2>
            <dl className="space-y-4">
              {product.specifications.dimensions && (
                <div className="flex justify-between py-3 border-b">
                  <dt className="font-medium">Dimensiones</dt>
                  <dd className="text-muted-foreground">{product.specifications.dimensions}</dd>
                </div>
              )}
              {product.specifications.weight && (
                <div className="flex justify-between py-3 border-b">
                  <dt className="font-medium">Peso</dt>
                  <dd className="text-muted-foreground">{product.specifications.weight}</dd>
                </div>
              )}
              {product.specifications.material && (
                <div className="flex justify-between py-3 border-b">
                  <dt className="font-medium">Material</dt>
                  <dd className="text-muted-foreground">{product.specifications.material}</dd>
                </div>
              )}
              {product.specifications.capacity && (
                <div className="flex justify-between py-3 border-b">
                  <dt className="font-medium">Capacidad</dt>
                  <dd className="text-muted-foreground">{product.specifications.capacity}</dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>
    </div>
  )
}
