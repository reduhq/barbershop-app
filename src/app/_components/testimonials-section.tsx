import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "La mejor barbería de la ciudad. El nivel de detalle y profesionalismo es incomparable. Siempre salgo sintiéndome como una nueva persona.",
    author: "Carlos Mendoza",
    role: "Empresario",
  },
  {
    quote:
      "Llevo años viniendo aquí y nunca me han decepcionado. El ambiente es increíble y los barberos son verdaderos artistas.",
    author: "Miguel Ángel Torres",
    role: "Arquitecto",
  },
  {
    quote:
      "Atención personalizada, productos de primera calidad y resultados excepcionales. No cambiaría esta barbería por nada.",
    author: "Roberto Silva",
    role: "Director Creativo",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 overflow-hidden bg-secondary">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/barbershop-interior-with-vintage-chairs-in-black-a.jpg"
          alt="Barbershop interior"
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-secondary/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Testimonios</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Lo Que Dicen Nuestros Clientes
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="space-y-6">
              <Quote className="w-12 h-12 text-primary" />
              <p className="text-lg text-foreground leading-relaxed italic">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="space-y-1">
                <div className="font-bold text-foreground">{testimonial.author}</div>
                <div className="text-sm text-primary">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
