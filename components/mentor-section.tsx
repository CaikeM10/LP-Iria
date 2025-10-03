"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

export function MentorSection() {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-16 md:py-24" style={{ backgroundColor: "var(--brown)" }}>
      <div className="container mx-auto px-4">
        <h2
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-balance"
          style={{ color: "var(--turquoise)" }}
        >
          Sobre a Mentora
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Text */}
          <div className="space-y-6">
            <p className="text-lg md:text-xl leading-relaxed" style={{ color: "var(--beige)" }}>
              Sou <strong style={{ color: "var(--gold)" }}>Íria Sabóia</strong>, especialista em gestão de clínicas. Há
              mais de 10 anos ajudo profissionais da saúde a transformarem seus consultórios em negócios lucrativos,
              sustentáveis e equilibrados.
            </p>

            <p className="text-lg md:text-xl leading-relaxed" style={{ color: "var(--beige)" }}>
              Meu propósito é mostrar que é possível ter reconhecimento, rentabilidade e qualidade de vida sem precisar
              se sobrecarregar.
            </p>

            <Button
              onClick={scrollToRegistration}
              size="lg"
              className="text-lg font-semibold px-8 py-6 hover:scale-105 transition-transform"
              style={{
                backgroundColor: "var(--gold)",
                color: "var(--brown)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--gold-dark)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--gold)"
              }}
            >
              Quero participar do evento
            </Button>
          </div>

          {/* Right side - Image */}
          <div className="relative h-[400px] md:h-[500px]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/-ria-sab-ia-professional-mentor-portrait-elegant.jpg" alt="Íria Sabóia" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
