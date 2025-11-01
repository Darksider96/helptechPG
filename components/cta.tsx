import { Mail, BookOpen, Users } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Seu Guia Completo para Aprender Programação
          </h2>

          <p className="text-xl text-foreground/70 mb-12 text-balance">
            HelpTechPG é um portal educacional que direciona jovens através dos melhores caminhos para aprender
            programação. Conheça as tecnologias em alta, estude os roadmaps e aperfeiçoe sua lógica com exercícios.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <BookOpen size={24} />
              </div>
              <p className="font-semibold">Roadmaps Estruturados</p>
              <p className="text-sm text-foreground/70">
                Caminhos claros para cada tecnologia com recomendações de estudo
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                <Users size={24} />
              </div>
              <p className="font-semibold">Comunidade Aberta</p>
              <p className="text-sm text-foreground/70">Conecte-se com outros aprendizes e compartilhe conhecimento</p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                <Mail size={24} />
              </div>
              <p className="font-semibold">Artigos e Notícias</p>
              <p className="text-sm text-foreground/70">Fique atualizado com as tendências do mundo da tecnologia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
