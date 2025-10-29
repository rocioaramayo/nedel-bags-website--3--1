"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ShoppingBag, User } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { totalItems } = useCart()
  const { isAuthenticated } = useAuth()
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container grid grid-cols-3 h-16 items-center px-4 md:px-6">
        {/* Logo a la izquierda */}
        <div className="flex items-center justify-start">
          <Link href="/" className="flex items-center">
            <div className="flex flex-col items-center leading-none -space-y-1">
              <span className="text-2xl font-serif font-bold tracking-wider" style={{ fontFamily: 'Georgia, serif' }}>
                NEDEL
              </span>
              <span className="text-sm font-serif tracking-widest" style={{ fontFamily: 'Georgia, serif' }}>
                BAGS
              </span>
            </div>
          </Link>
        </div>
        {/* Navegación centrada */}
        <div className="hidden md:flex items-center justify-center gap-8 mx-auto">
  <Link href="/productos" className="text-sm font-medium transition-colors hover:text-primary">
    Productos
  </Link>
          {isHome ? (
            <>
              <a href="#caracteristicas" className="text-sm font-medium transition-colors hover:text-primary">
                Caracteristicas
              </a>
              <a href="#nosotros" className="text-sm font-medium transition-colors hover:text-primary">
                Nosotros
              </a>
            </>
          ) : (
            <>
              <Link href="/#caracteristicas" className="text-sm font-medium transition-colors hover:text-primary">
                Caracteristicas
              </Link>
              <Link href="/#nosotros" className="text-sm font-medium transition-colors hover:text-primary">
                Nosotros
              </Link>
            </>
          )}
        </div>
        {/* Acciones a la derecha */}
        <div className="flex items-center gap-2 justify-end">
          <div className="hidden md:flex items-center gap-2">
            <Link href={isAuthenticated ? "/perfil" : "/login"}>
              <Button variant="ghost" size="icon" aria-label="Cuenta">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/carrito" className="relative">
              <Button variant="ghost" size="icon" className="relative" aria-label="Carrito">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/productos">
              <Button style={{ backgroundColor: "#15161A", color: "#FAFAF8" }} className="hover:opacity-90">
                Comprar Ahora
              </Button>
            </Link>
          </div>
          {/* Mobile controls (visible only on mobile) */}
          <div className="flex items-center gap-2 md:hidden">
            <Link href={isAuthenticated ? "/perfil" : "/login"}>
              <Button variant="ghost" size="icon" aria-label="Cuenta">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/carrito" className="relative">
              <Button variant="ghost" size="icon" className="relative" aria-label="Carrito">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border md:hidden">
          <div className="container space-y-4 px-4 py-6">
            <Link
              href="/productos"
              className="block text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Productos
            </Link>
            {isHome ? (
              <>
                <a
                  href="#caracteristicas"
                  className="block text-sm font-medium transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Caracteristicas
                </a>
                <a
                  href="#nosotros"
                  className="block text-sm font-medium transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Nosotros
                </a>
              </>
            ) : (
              <>
                <Link
                  href="/#caracteristicas"
                  className="block text-sm font-medium transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Caracteristicas
                </Link>
                <Link
                  href="/#nosotros"
                  className="block text-sm font-medium transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Nosotros
                </Link>
              </>
            )}
            <Link href="/productos" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full" style={{ backgroundColor: "#15161A", color: "#FAFAF8" }}>
                Comprar Ahora
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}






