import { HeroSection } from "@/components/hero-section"
import { PainPointsSection } from "@/components/pain-points-section"
import { ResultsSection } from "@/components/results-section"
import { PillarsSection } from "@/components/pillars-section"
import { MentorSection } from "@/components/mentor-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { RegistrationSection } from "@/components/registration-section"
import { Footer } from "@/components/footer"
import { StickyHeader } from "@/components/sticky-header"

export default function Home() {
  return (
    <main className="min-h-screen">
      <StickyHeader />
      <HeroSection />
      <PainPointsSection />
      <ResultsSection />
      <PillarsSection />
      <MentorSection />
      <TestimonialsSection />
      <RegistrationSection />
      <Footer />
    </main>
  )
}
