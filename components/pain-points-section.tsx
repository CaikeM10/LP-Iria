import { AlertCircle, Calendar, Clock } from "lucide-react"

export function PainPointsSection() {
  const painPoints = [
    {
      icon: Calendar,
      text: "Agenda cheia, mas faturamento baixo?",
    },
    {
      icon: Clock,
      text: "Pouco tempo para você e sua família?",
    },
    {
      icon: AlertCircle,
      text: "Insegurança em atrair pacientes que realmente valorizam seu trabalho?",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-balance"
          style={{ color: "var(--turquoise)" }}
        >
          Você se identifica com isso?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {painPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ backgroundColor: "var(--beige-light)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--gold)" }}
                >
                  <Icon className="w-8 h-8" style={{ color: "var(--brown)" }} />
                </div>
                <p className="text-lg font-semibold leading-relaxed" style={{ color: "var(--brown)" }}>
                  {point.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
