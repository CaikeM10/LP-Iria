"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function RegistrationSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    instagram: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Inscrição realizada com sucesso! Em breve você receberá mais informações.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="registration" className="py-16 md:py-24" style={{ backgroundColor: "var(--turquoise)" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-white text-balance">
            Garanta agora sua vaga no evento gratuito
          </h2>

          <p className="text-xl text-center text-white mb-8">Consultório Sustentável</p>

          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-2xl">
            <div className="space-y-2">
              <Label htmlFor="name" style={{ color: "var(--brown)" }}>
                Nome completo *
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="border-2"
                style={{ borderColor: "var(--beige)" }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" style={{ color: "var(--brown)" }}>
                E-mail *
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="border-2"
                style={{ borderColor: "var(--beige)" }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsapp" style={{ color: "var(--brown)" }}>
                WhatsApp *
              </Label>
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                required
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                className="border-2"
                style={{ borderColor: "var(--beige)" }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram" style={{ color: "var(--brown)" }}>
                Instagram
              </Label>
              <Input
                id="instagram"
                name="instagram"
                type="text"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="@seu_instagram"
                className="border-2"
                style={{ borderColor: "var(--beige)" }}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full text-lg font-semibold py-6 hover:scale-105 transition-transform"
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
          </form>
        </div>
      </div>
    </section>
  )
}
