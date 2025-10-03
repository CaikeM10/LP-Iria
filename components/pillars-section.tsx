import { BarChart3, Target, Users, DollarSign, Scale } from "lucide-react"

export function PillarsSection() {
  const pillars = [
    {
      icon: BarChart3,
      title: "Gestão inteligente da agenda",
    },
    {
      icon: Target,
      title: "Posicionamento que atrai os pacientes certos",
    },
    {
      icon: Users,
      title: "Estratégias de fidelização",
    },
    {
      icon: DollarSign,
      title: "Rentabilidade sem sobrecarga",
    },
    {
      icon: Scale,
      title: "Equilíbrio entre vida pessoal e profissional",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-balance"
          style={{ color: "var(--turquoise)" }}
        >
          Os 5 pilares do Consultório Sustentável
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2"
                style={{
                  backgroundColor: "var(--beige-light)",
                  borderColor: "var(--gold)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--turquoise)" }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold leading-relaxed" style={{ color: "var(--brown)" }}>
                  {pillar.title}
                </h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
