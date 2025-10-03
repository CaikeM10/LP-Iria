"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "var(--brown)" }}>
      {/* Decorative gold circles */}
      <div className="gold-circle" style={{ width: "400px", height: "400px", top: "-100px", right: "-100px" }} />
      <div className="gold-circle" style={{ width: "300px", height: "300px", bottom: "-50px", left: "-50px" }} />

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-6">
            <h1
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
              style={{ color: "var(--turquoise)" }}
            >
              Consultório Sustentável: como transformar sua clínica em um negócio lucrativo e equilibrado
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-pretty" style={{ color: "var(--beige)" }}>
              Evento online e gratuito com Íria Sabóia. Descubra como conquistar mais pacientes, aumentar seus lucros e
              ainda ter mais tempo para você.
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
              Quero garantir minha vaga
            </Button>
          </div>

          {/* Right side - Image */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/professional-woman-mentor--ria-sab-ia-elegant-port.jpg"
                alt="Íria Sabóia - Mentora"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
