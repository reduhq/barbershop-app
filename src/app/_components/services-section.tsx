import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Scissors, Sparkles, Radar as Razor, Brush } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Corte de Cabello",
    description: "Cortes precisos y modernos adaptados a tu estilo personal y tipo de rostro.",
    price: "Desde $45",
  },
  {
    icon: Razor,
    title: "Afeitado Clásico",
    description: "Afeitado tradicional con toalla caliente y productos premium para un acabado impecable.",
    price: "Desde $35",
  },
  {
    icon: Brush,
    title: "Diseño de Barba",
    description: "Perfilado y diseño de barba para mantener un look profesional y cuidado.",
    price: "Desde $30",
  },
  {
    icon: Sparkles,
    title: "Tratamiento Capilar",
    description: "Tratamientos especializados para fortalecer y revitalizar tu cabello.",
    price: "Desde $50",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Servicios</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground">
            Ofrecemos una gama completa de servicios de barbería premium diseñados para el hombre moderno.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="bg-card border-border p-8 hover:border-primary transition-colors group">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="text-primary font-bold text-lg pt-2">{service.price}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Ver Todos los Servicios
          </Button>
        </div>
      </div>
    </section>
  )
}
