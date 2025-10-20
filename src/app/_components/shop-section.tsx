import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    name: "Pomada Premium",
    price: "$28",
    image: "/premium-hair-pomade-product-on-white-background--p.jpg",
  },
  {
    name: "Aceite para Barba",
    price: "$32",
    image: "/beard-oil-bottle-on-white-background--luxury-groom.jpg",
  },
  {
    name: "Cera Moldeadora",
    price: "$25",
    image: "/hair-wax-product-on-white-background--professional.jpg",
  },
  {
    name: "Kit de Cuidado",
    price: "$85",
    image: "/grooming-kit-set-on-white-background--premium-barb.jpg",
  },
]

export function ShopSection() {
  return (
    <section id="shop" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Tienda</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Productos Premium</h2>
          <p className="text-lg text-muted-foreground">
            Lleva la experiencia Elite Barber a casa con nuestros productos seleccionados.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product, index) => (
            <Card
              key={index}
              className="bg-card border-border overflow-hidden group hover:border-primary transition-colors"
            >
              <div className="aspect-square bg-white overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                  <p className="text-primary font-bold text-lg">{product.price}</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full border-foreground text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Agregar al Carrito
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Ver Toda la Tienda
          </Button>
        </div>
      </div>
    </section>
  )
}
