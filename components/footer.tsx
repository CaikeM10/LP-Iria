import { Instagram, Facebook, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12" style={{ backgroundColor: "var(--brown)" }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-center">
            <a href="#hero" className="hover:underline transition-colors" style={{ color: "var(--beige)" }}>
              Início
            </a>
            <a href="#mentoria" className="hover:underline transition-colors" style={{ color: "var(--beige)" }}>
              Mentoria
            </a>
            <a href="#ebook" className="hover:underline transition-colors" style={{ color: "var(--beige)" }}>
              Ebook
            </a>
            <a href="#contato" className="hover:underline transition-colors" style={{ color: "var(--beige)" }}>
              Contato
            </a>
          </nav>

          {/* Social Media Icons */}
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              style={{ backgroundColor: "var(--gold)" }}
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" style={{ color: "var(--brown)" }} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              style={{ backgroundColor: "var(--gold)" }}
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" style={{ color: "var(--brown)" }} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              style={{ backgroundColor: "var(--gold)" }}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" style={{ color: "var(--brown)" }} />
            </a>
            <a
              href="mailto:contato@consultoriosustentavel.com"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              style={{ backgroundColor: "var(--gold)" }}
              aria-label="Email"
            >
              <Mail className="w-5 h-5" style={{ color: "var(--brown)" }} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-center" style={{ color: "var(--beige)" }}>
            © 2025 Consultório Sustentável | Desenvolvido por CodeCrat.dev
          </p>
        </div>
      </div>
    </footer>
  )
}
