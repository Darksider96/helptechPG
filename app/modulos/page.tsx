import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { BookOpen, Code2, GitBranch, RotateCw } from "lucide-react"

export default function ModulesPage() {
  const modules = [
    {
      id: 1,
      title: "Módulo 1: Algoritmos",
      description: "Aprenda os conceitos fundamentais de algoritmos, formas de representação e tipos de dados.",
      icon: Code2,
      color: "from-blue-500 to-blue-600",
      topics: ["Conceitos de Algoritmo", "Formas de Representação", "Tipos de Dados"],
    },
    {
      id: 2,
      title: "Módulo 2: Variáveis, Constantes e Operadores",
      description: "Explore variáveis, constantes, entrada/saída de dados e diferentes tipos de operadores.",
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
      topics: ["Constantes e Variáveis", "Entrada e Saída", "Operadores"],
    },
    {
      id: 3,
      title: "Módulo 3: Estruturas de Seleção",
      description: "Domine as estruturas condicionais If/Else e Switch/Case para controlar o fluxo.",
      icon: GitBranch,
      color: "from-orange-500 to-orange-600",
      topics: ["If/Else Simples", "If/Else Composto", "Switch/Case"],
    },
    {
      id: 4,
      title: "Módulo 4: Estruturas de Repetição",
      description: "Aprenda loops e estruturas de repetição: For, While e Do/While.",
      icon: RotateCw,
      color: "from-cyan-500 to-cyan-600",
      topics: ["For", "While", "Do/While"],
    },
  ]

  return (
    <main>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/10">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Módulos de Aprendizado</h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Estude Lógica de Programação através de 4 módulos estruturados com conteúdo completo, exemplos práticos e
              exercícios
            </p>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {modules.map((module) => {
                const IconComponent = module.icon
                return (
                  <Link key={module.id} href={`/modulos/modulo-${module.id}`} className="group">
                    <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-lg h-full cursor-pointer">
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${module.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <h2 className="text-2xl font-bold text-foreground mb-3">{module.title}</h2>
                      <p className="text-muted-foreground mb-6">{module.description}</p>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-2">
                        {module.topics.map((topic, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* Arrow */}
                      <div className="mt-6 flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                        Acessar Módulo →
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
