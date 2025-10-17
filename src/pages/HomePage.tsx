import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { ShoppingBag, Palette, Image, Truck, Shield, Star } from 'lucide-react'

export function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Crea Tu Camiseta Perfecta
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Diseña, personaliza y compra camisetas únicas con nuestro sistema de personalización avanzado
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg">
            <Link to="/productos">Ver Productos</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/galeria">Galería de Diseños</Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6 space-y-2 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Palette className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Personalización Total</h3>
            <p className="text-sm text-muted-foreground">
              Sube tus diseños, elige colores, talles y tipos de estampa
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-2 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Image className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Galería de Diseños</h3>
            <p className="text-sm text-muted-foreground">
              Explora nuestra colección de diseños prediseñados o sube los tuyos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-2 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Compra Fácil</h3>
            <p className="text-sm text-muted-foreground">
              Carrito de compras integrado con sistema de pedidos
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Benefits */}
      <section className="bg-muted/50 rounded-lg p-8 space-y-6">
        <h2 className="text-center text-3xl font-bold">¿Por Qué Elegirnos?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0">
              <Truck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Envío Rápido</h4>
              <p className="text-sm text-muted-foreground">
                Entrega en 3-5 días hábiles a todo el país
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Garantía de Calidad</h4>
              <p className="text-sm text-muted-foreground">
                Productos de alta calidad con garantía de satisfacción
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0">
              <Star className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Diseños Únicos</h4>
              <p className="text-sm text-muted-foreground">
                Crea diseños totalmente personalizados a tu gusto
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-12 space-y-6">
        <h2 className="text-3xl font-bold">¿Listo para Comenzar?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Explora nuestro catálogo de productos y crea la camiseta perfecta para ti
        </p>
        <Button asChild size="lg">
          <Link to="/productos">Explorar Productos</Link>
        </Button>
      </section>
    </div>
  )
}
