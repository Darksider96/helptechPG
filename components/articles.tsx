import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const articles = [
  {
    title: "TypeScript em 2025: O Futuro da Tipagem Estática",
    excerpt: "Descubra as últimas features do TypeScript e por que ele é essencial para desenvolvedores modernos.",
    date: "2025-10-28",
    category: "TypeScript",
    readTime: "8 min",
    image: "/typescript-programming.png",
  },
  {
    title: "React 19: Server Components e Tudo que Mudou",
    excerpt: "Entenda as mudanças revolucionárias do React 19 e como elas impactam seu desenvolvimento.",
    date: "2025-10-25",
    category: "React",
    readTime: "12 min",
    image: "/react-javascript-framework.png",
  },
  {
    title: "AI na Web: Integrando IA em Suas Aplicações",
    excerpt: "Aprenda como usar APIs de IA modernas para potencializar suas aplicações web.",
    date: "2025-10-22",
    category: "IA & Web",
    readTime: "10 min",
    image: "/artificial-intelligence-web-development.jpg",
  },
]

export function Articles() {
  return (
    <section id="articles" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Últimas Notícias e Artigos</h2>
          <p className="text-lg text-foreground/70">Mantenha-se atualizado com as novidades do mundo da programação</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Card key={article.title} className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
              <div className="aspect-video overflow-hidden bg-border">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-foreground/60">{article.readTime}</span>
                </div>

                <h3 className="text-xl font-bold mb-3 line-clamp-2">{article.title}</h3>
                <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-foreground/60">
                    <Calendar size={14} />
                    {new Date(article.date).toLocaleDateString("pt-BR")}
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Ver Todos os Artigos
          </Button>
        </div>
      </div>
    </section>
  )
}
