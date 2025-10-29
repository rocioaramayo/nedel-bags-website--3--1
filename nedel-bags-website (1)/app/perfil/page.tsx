"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { Package, User, LogOut } from "lucide-react"

export default function PerfilPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, logout, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "perfil")

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    const savedOrders = JSON.parse(localStorage.getItem("nedel-orders") || "[]")
    setOrders(savedOrders)
  }, [isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <section className="flex-1 py-20 md:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-2">
                Mi <span style={{ color: "#007C6C" }}>Perfil</span>
              </h1>
              <p className="text-muted-foreground text-lg">Gestioná tu cuenta y pedidos</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="perfil">
                  <User className="h-4 w-4 mr-2" />
                  Mi Perfil
                </TabsTrigger>
                <TabsTrigger value="pedidos">
                  <Package className="h-4 w-4 mr-2" />
                  Mis Pedidos
                </TabsTrigger>
              </TabsList>

              <TabsContent value="perfil" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Información Personal</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Nombre</p>
                        <p className="font-medium">{user.nombre}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Email</p>
                        <p className="font-medium">{user.email}</p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <Button variant="destructive" onClick={handleLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Cerrar Sesión
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pedidos" className="space-y-6">
                {orders.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">No tenés pedidos aún</h3>
                      <p className="text-muted-foreground mb-6">Empezá a comprar para ver tus pedidos aquí</p>
                      <Button
                        onClick={() => router.push("/productos")}
                        style={{ backgroundColor: "#007C6C", color: "#FAFAF8" }}
                      >
                        Ver Productos
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {orders.reverse().map((order) => (
                      <Card key={order.id}>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">Pedido #{order.id}</CardTitle>
                              <p className="text-sm text-muted-foreground mt-1">
                                {new Date(order.date).toLocaleDateString("es-AR", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            </div>
                            <span
                              className="px-3 py-1 rounded-full text-xs font-medium"
                              style={{ backgroundColor: "rgba(0, 124, 108, 0.1)", color: "#007C6C" }}
                            >
                              {order.status}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {order.items.map((item: any) => (
                              <div key={item.id} className="flex justify-between text-sm">
                                <span>
                                  {item.name} x{item.quantity}
                                </span>
                                <span className="font-medium">
                                  ${(item.price * item.quantity).toLocaleString("es-AR")}
                                </span>
                              </div>
                            ))}
                            <div className="border-t border-border pt-3 flex justify-between font-bold">
                              <span>Total</span>
                              <span style={{ color: "#007C6C" }}>${order.total.toLocaleString("es-AR")}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
