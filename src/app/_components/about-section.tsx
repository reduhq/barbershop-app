import { Button } from "@/components/ui/button"
import { Award, Clock, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/professional-barber-tools-and-equipment-in-black-a.jpg"
              alt="Professional barbering tools"
              className="w-full h-[600px] object-cover grayscale"
            />
            <div className="absolute inset-0 border-2 border-primary -translate-x-4 -translate-y-4 -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary text-sm font-medium tracking-widest uppercase">Bienvenido</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Maestría en Cada Corte</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Con más de 15 años de experiencia, Elite Barber se ha establecido como el destino premium para hombres
                que valoran la calidad, el estilo y la atención al detalle. Nuestro equipo de barberos expertos combina
                técnicas tradicionales con tendencias modernas.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Cada visita es una experiencia única diseñada para que te sientas renovado, confiado y listo para
                conquistar el mundo.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <Award className="w-8 h-8 text-primary" />
                <div className="text-3xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground">Años de Experiencia</div>
              </div>
              <div className="space-y-2">
                <Users className="w-8 h-8 text-primary" />
                <div className="text-3xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfechos</div>
              </div>
              <div className="space-y-2">
                <Clock className="w-8 h-8 text-primary" />
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Reservas Online</div>
              </div>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Conocer Más</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
