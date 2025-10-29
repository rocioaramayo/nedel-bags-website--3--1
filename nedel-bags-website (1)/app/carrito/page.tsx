"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/contexts/cart-context"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"

export default function CarritoPage() {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart()

  if (cart.length === 0) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <section className="flex-1 py-20 md:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="flex justify-center">
                <div
                  className="h-24 w-24 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(197, 155, 115, 0.1)" }}
                >
                  <ShoppingBag className="h-12 w-12" style={{ color: "#C59B73" }} />
                </div>
              </div>
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Tu carrito está vacío</h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Explorá nuestro catálogo y encontrá la mochila o cartera perfecta para vos.
                </p>
              </div>
              <Link href="/productos">
                <Button size="lg" style={{ backgroundColor: "#C59B73", color: "#FAFAF8" }} className="hover:opacity-90">
                  Ver Productos
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="flex-1 py-20 md:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
                Carrito de <span style={{ color: "#C59B73" }}>Compras</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Tenés {totalItems} {totalItems === 1 ? "producto" : "productos"} en tu carrito
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-lg">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            <p className="font-bold" style={{ color: "#C59B73" }}>
                              ${item.price.toLocaleString("es-AR")}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-12 text-center font-medium">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Trash2 className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardContent className="p-6 space-y-6">
                    <h2 className="text-xl font-bold">Resumen del Pedido</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">${totalPrice.toLocaleString("es-AR")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Envío</span>
                        <span className="font-medium text-primary">Gratis</span>
                      </div>
                      <div className="border-t border-border pt-3">
                        <div className="flex justify-between">
                          <span className="font-bold text-lg">Total</span>
                          <span className="font-bold text-lg" style={{ color: "#C59B73" }}>
                            ${totalPrice.toLocaleString("es-AR")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link href="/checkout" className="block">
                      <Button
                        className="w-full hover:opacity-90"
                        size="lg"
                        style={{ backgroundColor: "#C59B73", color: "#FAFAF8" }}
                      >
                        Finalizar Compra
                      </Button>
                    </Link>
                    <Link href="/productos" className="block">
                      <Button variant="outline" className="w-full bg-transparent" size="lg">
                        Seguir Comprando
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
