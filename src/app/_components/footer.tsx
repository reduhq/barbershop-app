import { Scissors, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-muted-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Scissors className="w-8 h-8 text-primary rotate-45" />
              <span className="text-2xl font-bold text-foreground">ELITE BARBER</span>
            </div>
            <p className="text-sm leading-relaxed">
              La experiencia de barbería premium que eleva tu estilo y confianza.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">Enlaces</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-sm hover:text-primary transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#team" className="text-sm hover:text-primary transition-colors">
                  Equipo
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-sm hover:text-primary transition-colors">
                  Precios
                </a>
              </li>
              <li>
                <a href="#shop" className="text-sm hover:text-primary transition-colors">
                  Tienda
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">Servicios</h3>
            <ul className="space-y-3">
              <li className="text-sm">Corte de Cabello</li>
              <li className="text-sm">Afeitado Clásico</li>
              <li className="text-sm">Diseño de Barba</li>
              <li className="text-sm">Tratamiento Capilar</li>
              <li className="text-sm">Paquete Premium</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>123 Main Street, Ciudad, Estado 12345</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span>info@elitebarber.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm">© {new Date().getFullYear()} Elite Barber. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
