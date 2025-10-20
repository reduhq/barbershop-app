import { AboutSection } from "./_components/about-section";
import { Footer } from "./_components/footer";
import { HeroSection } from "./_components/hero-section";
import { Navigation } from "./_components/navigation";
import { PricingSection } from "./_components/pricing-section";
import { ServicesSection } from "./_components/services-section";
import { ShopSection } from "./_components/shop-section";
import { TeamSection } from "./_components/team-section";
import { TestimonialsSection } from "./_components/testimonials-section";


export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <TeamSection />
      <PricingSection />
      <ShopSection />
      {/* <BookingSection /> */}
      <Footer />
    </main>
  )
}
