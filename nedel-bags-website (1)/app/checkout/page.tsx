"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/contexts/cart-context"
import { ArrowLeft, CreditCard, Wallet } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, totalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    direccion: "",
    ciudad: "",
    provincia: "",
    codigoPostal: "",
    metodoPago: "tarjeta",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Save order to localStorage
    const order = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cart,
      total: totalPrice,
      customer: formData,
      status: "confirmado",
    }

    const orders = JSON.parse(localStorage.getItem("nedel-orders") || "[]")
    orders.push(order)
    localStorage.setItem("nedel-orders", JSON.stringify(orders))

    clearCart()
    router.push("/perfil?tab=pedidos")
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <section className="flex-1 py-20 md:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Tu carrito está vacío</h1>
              <p className="text-muted-foreground text-lg">
                Agregá productos a tu carrito antes de proceder al checkout.
              </p>
              <Link href="/productos">
                <Button size="lg" style={{ backgroundColor: "#007C6C", color: "#FAFAF8" }}>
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
            <Link
              href="/carrito"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al carrito
            </Link>

            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12">
              Finalizar <span style={{ color: "#007C6C" }}>Compra</span>
            </h1>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-8 lg:grid-cols-3">
                {/* Checkout Form */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Contact Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Información de Contacto</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="nombre">Nombre Completo *</Label>
                          <Input
                            id="nombre"
                            name="nombre"
                            required
                            value={formData.nombre}
                            onChange={handleInputChange}
                            placeholder="Juan Pérez"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="juan@ejemplo.com"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telefono">Teléfono *</Label>
                        <Input
                          id="telefono"
                          name="telefono"
                          type="tel"
                          required
                          value={formData.telefono}
                          onChange={handleInputChange}
                          placeholder="+54 11 1234-5678"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Shipping Address */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Dirección de Envío</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="direccion">Dirección *</Label>
                        <Input
                          id="direccion"
                          name="direccion"
                          required
                          value={formData.direccion}
                          onChange={handleInputChange}
                          placeholder="Av. Corrientes 1234"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor="ciudad">Ciudad *</Label>
                          <Input
                            id="ciudad"
                            name="ciudad"
                            required
                            value={formData.ciudad}
                            onChange={handleInputChange}
                            placeholder="Buenos Aires"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="provincia">Provincia *</Label>
                          <Input
                            id="provincia"
                            name="provincia"
                            required
                            value={formData.provincia}
                            onChange={handleInputChange}
                            placeholder="CABA"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="codigoPostal">Código Postal *</Label>
                          <Input
                            id="codigoPostal"
                            name="codigoPostal"
                            required
                            value={formData.codigoPostal}
                            onChange={handleInputChange}
                            placeholder="1234"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Payment Method */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Método de Pago</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup
                        value={formData.metodoPago}
                        onValueChange={(value) => setFormData({ ...formData, metodoPago: value })}
                        className="space-y-3"
                      >
                        <div className="flex items-center space-x-3 rounded-lg border border-border p-4 hover:border-primary transition-colors">
                          <RadioGroupItem value="tarjeta" id="tarjeta" />
                          <Label htmlFor="tarjeta" className="flex items-center gap-3 cursor-pointer flex-1">
                            <CreditCard className="h-5 w-5" style={{ color: "#007C6C" }} />
                            <div>
                              <div className="font-medium">Tarjeta de Crédito/Débito</div>
                              <div className="text-sm text-muted-foreground">Visa, Mastercard, American Express</div>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 rounded-lg border border-border p-4 hover:border-primary transition-colors">
                          <RadioGroupItem value="mercadopago" id="mercadopago" />
                          <Label htmlFor="mercadopago" className="flex items-center gap-3 cursor-pointer flex-1">
                            <Wallet className="h-5 w-5" style={{ color: "#007C6C" }} />
                            <div>
                              <div className="font-medium">Mercado Pago</div>
                              <div className="text-sm text-muted-foreground">Pago seguro con Mercado Pago</div>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>
                    </CardContent>
                  </Card>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <Card className="sticky top-20">
                    <CardHeader>
                      <CardTitle>Resumen del Pedido</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.name} x{item.quantity}
                            </span>
                            <span className="font-medium">${(item.price * item.quantity).toLocaleString("es-AR")}</span>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3 border-t border-border pt-3">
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
                            <span className="font-bold text-lg" style={{ color: "#007C6C" }}>
                              ${totalPrice.toLocaleString("es-AR")}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        type="submit"
                        className="w-full hover:opacity-90"
                        size="lg"
                        style={{ backgroundColor: "#007C6C", color: "#FAFAF8" }}
                        disabled={isProcessing}
                      >
                        {isProcessing ? "Procesando..." : "Confirmar Pedido"}
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        Al confirmar tu pedido, aceptás nuestros términos y condiciones
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
