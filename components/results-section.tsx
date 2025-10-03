"use client"

import { Calendar, TrendingUp, Heart, Smile } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ResultsSection() {
  const results = [
    {
      icon: Calendar,
      title: "Agenda organizada e equilibrada",
    },
    {
      icon: TrendingUp,
      title: "Mais lucro por paciente",
    },
    {
      icon: Heart,
      title: "Pacientes fiéis e valorizando seu trabalho",
    },
    {
      icon: Smile,
      title: "Qualidade de vida para você e sua família",
    },
  ]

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
          O que você vai conquistar com o Consultório Sustentável
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {results.map((result, index) => {
            const Icon = result.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl shadow-lg"
                style={{ backgroundColor: "var(--beige-light)" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--gold)" }}
                >
                  <Icon className="w-7 h-7" style={{ color: "var(--brown)" }} />
                </div>
                <h3 className="text-lg font-bold leading-relaxed" style={{ color: "var(--brown)" }}>
                  {result.title}
                </h3>
              </div>
            )
          })}
        </div>

        <div className="text-center">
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
      </div>
    </section>
  )
}
