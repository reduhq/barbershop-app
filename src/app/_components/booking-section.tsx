// "use client"

// import type React from "react"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Calendar, Clock, User, Phone, Mail } from "lucide-react"

// export function BookingSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     date: "",
//     time: "",
//     service: "",
//   })

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     console.log("Booking submitted:", formData)
//     // Handle booking logic here
//   }

//   return (
//     <section id="booking" className="relative py-24 overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/barbershop-tools-and-equipment-on-dark-background-.jpg"
//           alt="Barbershop tools"
//           className="w-full h-full object-cover opacity-20 grayscale"
//         />
//         <div className="absolute inset-0 bg-background/95" />
//       </div>

//       <div className="relative z-10 container mx-auto px-4">
//         {/* Header */}
//         <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
//           <div className="flex items-center justify-center gap-4">
//             <div className="h-px w-12 bg-primary" />
//             <span className="text-primary text-sm font-medium tracking-widest uppercase">Reserva</span>
//             <div className="h-px w-12 bg-primary" />
//           </div>
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Agenda Tu Cita</h2>
//           <p className="text-lg text-muted-foreground">
//             Reserva tu próxima visita y experimenta el servicio Elite Barber.
//           </p>
//         </div>

//         {/* Booking Form */}
//         <div className="max-w-2xl mx-auto">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-foreground flex items-center gap-2">
//                   <User className="w-4 h-4 text-primary" />
//                   Nombre Completo
//                 </label>
//                 <Input
//                   type="text"
//                   placeholder="Tu nombre"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground"
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-foreground flex items-center gap-2">
//                   <Phone className="w-4 h-4 text-primary" />
//                   Teléfono
//                 </label>
//                 <Input
//                   type="tel"
//                   placeholder="+1 (555) 000-0000"
//                   value={formData.phone}
//                   onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground"
//                   required
//                 />
//               </div>

//               <div className="space-y-2 md:col-span-2">
//                 <label className="text-sm font-medium text-foreground flex items-center gap-2">
//                   <Mail className="w-4 h-4 text-primary" />
//                   Email
//                 </label>
//                 <Input
//                   type="email"
//                   placeholder="tu@email.com"
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground"
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-foreground flex items-center gap-2">
//                   <Calendar className="w-4 h-4 text-primary" />
//                   Fecha
//                 </label>
//                 <Input
//                   type="date"
//                   value={formData.date}
//                   onChange={(e) => setFormData({ ...formData, date: e.target.value })}
//                   className="bg-input border-border text-foreground"
//                   required
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-foreground flex items-center gap-2">
//                   <Clock className="w-4 h-4 text-primary" />
//                   Hora
//                 </label>
//                 <Input
//                   type="time"
//                   value={formData.time}
//                   onChange={(e) => setFormData({ ...formData, time: e.target.value })}
//                   className="bg-input border-border text-foreground"
//                   required
//                 />
//               </div>

//               <div className="space-y-2 md:col-span-2">
//                 <label className="text-sm font-medium text-foreground">Servicio</label>
//                 <select
//                   value={formData.service}
//                   onChange={(e) => setFormData({ ...formData, service: e.target.value })}
//                   className="w-full h-10 px-3 bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//                   required
//                 >
//                   <option value="">Selecciona un servicio</option>
//                   <option value="haircut">Corte de Cabello</option>
//                   <option value="haircut-beard">Corte + Barba</option>
//                   <option value="shave">Afeitado Clásico</option>
//                   <option value="beard">Diseño de Barba</option>
//                   <option value="treatment">Tratamiento Capilar</option>
//                   <option value="premium">Paquete Premium</option>
//                 </select>
//               </div>
//             </div>

//             <Button
//               type="submit"
//               size="lg"
//               className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6"
//             >
//               Confirmar Reserva
//             </Button>
//           </form>
//         </div>
//       </div>
//     </section>
//   )
// }
