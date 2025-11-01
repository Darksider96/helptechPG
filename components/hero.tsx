import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-20 pb-32">
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
              Comece Gratuitamente
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button size="lg" variant="outline">
              Conheça a Comunidade
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-border">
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
