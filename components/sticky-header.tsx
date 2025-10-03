"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function StickyHeader() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{ backgroundColor: "var(--brown)" }}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h2 className="font-serif text-xl md:text-2xl font-bold" style={{ color: "var(--turquoise)" }}>
          Consultório Sustentável
        </h2>
        <Button
          onClick={scrollToRegistration}
          className="font-semibold hover:scale-105 transition-transform"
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
          Garantir Minha Vaga
        </Button>
      </div>
    </header>
  )
}
