"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image, { StaticImageData } from 'next/image'; 
import logo from "../assets/logo.png"; // Mantenha a importação da imagem

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Image 
            src={logo} // Passa o OBJETO logo diretamente para a prop src
            alt="Logo HelpTechPG" 
            width={40}  // Defina a largura exata desejada
            height={40} // Defina a altura exata desejada
            className="rounded-lg" 
          />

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
