"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dra. Maria Silva",
      role: "Dentista",
      text: "Depois do evento, consegui reorganizar minha agenda e aumentar meu faturamento em 40% sem trabalhar mais horas. A metodologia da Íria é transformadora!",
      rating: 5,
    },
    {
      name: "Dr. João Santos",
      role: "Fisioterapeuta",
      text: "Aprendi a atrair os pacientes certos e hoje tenho uma clínica sustentável que me permite ter tempo de qualidade com minha família. Recomendo muito!",
      rating: 5,
    },
    {
      name: "Dra. Ana Costa",
      role: "Psicóloga",
      text: "O Consultório Sustentável mudou completamente minha visão sobre gestão. Hoje tenho um negócio lucrativo e equilibrado. Gratidão, Íria!",
      rating: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-balance"
          style={{ color: "var(--turquoise)" }}
        >
          O que dizem nossos participantes
        </h2>

        <div className="max-w-4xl mx-auto relative">
          <Card className="p-8 md:p-12 shadow-xl" style={{ backgroundColor: "var(--beige-light)" }}>
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" style={{ color: "var(--gold)" }} />
              ))}
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-center mb-6 italic" style={{ color: "var(--brown)" }}>
              "{testimonials[currentIndex].text}"
            </p>

            <div className="text-center">
              <p className="font-bold text-lg" style={{ color: "var(--brown)" }}>
                {testimonials[currentIndex].name}
              </p>
              <p className="text-base" style={{ color: "var(--beige)" }}>
                {testimonials[currentIndex].role}
              </p>
            </div>
          </Card>

          <div className="flex justify-center gap-4 mt-8">
            <Button
              onClick={prev}
              variant="outline"
              size="icon"
              className="rounded-full bg-transparent"
              style={{
                borderColor: "var(--gold)",
                color: "var(--gold)",
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    backgroundColor: index === currentIndex ? "var(--gold)" : "var(--beige)",
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              onClick={next}
              variant="outline"
              size="icon"
              className="rounded-full bg-transparent"
              style={{
                borderColor: "var(--gold)",
                color: "var(--gold)",
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
