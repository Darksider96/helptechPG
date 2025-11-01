"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <span className="font-bold text-xl text-foreground">HelpTechPG</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#tech" className="text-foreground hover:text-primary transition-colors">
            Tecnologias
          </a>
          <a href="/#roadmap" className="text-foreground hover:text-primary transition-colors">
            Roadmap
          </a>
          <Link href="/modulos" className="text-foreground hover:text-primary transition-colors">
            Módulos
          </Link>
          <a href="/#articles" className="text-foreground hover:text-primary transition-colors">
            Artigos
          </a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 flex flex-col gap-4">
          <a href="/#tech" className="text-foreground hover:text-primary transition-colors">
            Tecnologias
          </a>
          <a href="/#roadmap" className="text-foreground hover:text-primary transition-colors">
            Roadmap
          </a>
          <Link href="/modulos" className="text-foreground hover:text-primary transition-colors">
            Módulos
          </Link>
          <a href="/#articles" className="text-foreground hover:text-primary transition-colors">
            Artigos
          </a>
        </div>
      )}
    </header>
  )
}
