const team = [
  {
    name: "Marco Rossi",
    role: "Master Barber",
    image: "/professional-male-barber-portrait-in-black-and-whi.jpg",
  },
  {
    name: "Diego Martínez",
    role: "Senior Barber",
    image: "/professional-male-barber-with-beard-portrait-in-bl.jpg",
  },
  {
    name: "Alejandro Cruz",
    role: "Barber Specialist",
    image: "/young-professional-barber-portrait-in-black-and-wh.jpg",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Equipo</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Nuestro Equipo</h2>
          <p className="text-lg text-muted-foreground">
            Conoce a los maestros barberos que harán realidad tu estilo ideal.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-[500px] object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
