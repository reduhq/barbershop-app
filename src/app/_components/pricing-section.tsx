import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const prices = [
  { service: "Corte de Cabello", price: "$45" },
  { service: "Corte + Barba", price: "$65" },
  { service: "Afeitado Clásico", price: "$35" },
  { service: "Diseño de Barba", price: "$30" },
  { service: "Corte Niño (hasta 12 años)", price: "$30" },
  { service: "Tratamiento Capilar", price: "$50" },
  { service: "Coloración", price: "$80" },
  { service: "Paquete Premium", price: "$120" },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <img
              src="/barber-cutting-hair-with-clippers-in-black-and-whi.jpg"
              alt="Professional barbering"
              className="w-full h-[600px] object-cover grayscale"
            />
          </div>

          {/* Pricing Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary text-sm font-medium tracking-widest uppercase">Precios</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Lista de Precios</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Servicios premium a precios justos. Calidad y experiencia que valen cada centavo.
              </p>
            </div>

            {/* Price List */}
            <div className="space-y-4">
              {prices.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-4 border-b border-border group hover:border-primary transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary" />
                    <span className="text-foreground font-medium">{item.service}</span>
                  </div>
                  <span className="text-primary font-bold text-lg">{item.price}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Reservar Cita Ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
