import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-20 pb-32">
      {/* NOVA DIV PARA O FUNDO DA IMAGEM 
        - Adiciona a imagem de fundo: bg-[url('/Gemini_Generated_Image_r6tdubr6tdubr6td.jpg')]
        - bg-no-repeat: Garante que não se repita.
        - bg-cover: Garante que ela cubra a área, mantendo as proporções.
        - opacity-10: Torna-a bem sutil para não interferir no texto.
        - z-0: Coloca-a atrás de todo o conteúdo.
      */}
      <div 
        className="absolute inset-0 bg-[url('/fundo.png')] bg-no-repeat bg-cover bg-center opacity-10 z-0"
        aria-hidden="true" 
      ></div>


      {/* Os elementos de blur podem ser mantidos ou removidos, dependendo do seu gosto. */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl z-10"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl z-10"></div>

      {/* Alteramos o z-index para z-20 para garantir que o conteúdo fique acima do fundo e dos blurs (z-10) */}
      <div className="container mx-auto px-4 relative z-20"> 
        <div className="text-center max-w-4xl mx-auto">
          {/* ... restante do código ... */}
          
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-4 py-2 mb-6">
            <Sparkles size={16} className="text-secondary" />
            <span className="text-sm text-secondary">Aprenda sem custos, com comunidade</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Domine a Programação do Seu Jeito
          </h1>

          <p className="text-xl text-foreground/70 text-balance mb-8 max-w-2xl mx-auto">
            HelpTechPG é uma plataforma educacional sem fins lucrativos que te direciona pelo universo da programação.
            Tecnologias, exercícios práticos e artigos atualizados em um só lugar.
          </p>
          <div>
            <Link 
              href="https://chat.whatsapp.com/JT7sVWxWPDtFSnPqTx35Tk"
              passHref 
    >
              
            <Button size="lg" variant="outline">
              Conheça a Comunidade
            </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-border mt-8 bg-background/80 p-4 rounded-lg"> {/* Adicionei um fundo semi-transparente aqui para garantir a legibilidade do texto de estatísticas */}
            <div>
              <div className="text-3xl font-bold text-primary">500+</div>
              <p className="text-sm text-foreground/60">Exercícios</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">15+</div>
              <p className="text-sm text-foreground/60">Tecnologias</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">1000+</div>
              <p className="text-sm text-foreground/60">Jovens Aprendendo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}