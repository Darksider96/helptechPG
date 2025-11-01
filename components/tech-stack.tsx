import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

const technologies = [
  { name: "TypeScript", level: "Avançado", trend: "Em Alta", color: "from-blue-500 to-blue-600" },
  { name: "React", level: "Essencial", trend: "Em Alta", color: "from-cyan-500 to-blue-500" },
  { name: "Next.js", level: "Intermediário", trend: "Crescendo", color: "from-gray-900 to-black" },
  { name: "Python", level: "Intermediário", trend: "Estável", color: "from-yellow-500 to-blue-600" },
  { name: "Node.js", level: "Intermediário", trend: "Em Alta", color: "from-green-600 to-green-700" },
  { name: "Tailwind CSS", level: "Intermediário", trend: "Em Alta", color: "from-cyan-400 to-blue-500" },
]

export function TechStack() {
  return (
    <section id="tech" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Tecnologias em Alta</h2>
          <p className="text-lg text-foreground/70">
            Fique por dentro das ferramentas e linguagens mais procuradas no mercado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech) => (
            <Card
              key={tech.name}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:border-primary/50"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tech.color} flex items-center justify-center text-white font-bold`}
                >
                  {tech.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1 bg-secondary/20 rounded-full px-3 py-1 text-xs font-semibold text-secondary">
                  <TrendingUp size={14} />
                  {tech.trend}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2">{tech.name}</h3>
              <p className="text-sm text-foreground/70 mb-4">
                Nível: <span className="font-semibold text-foreground">{tech.level}</span>
              </p>

              <div className="w-full bg-border rounded-full h-2">
                <div className={`bg-gradient-to-r ${tech.color} h-2 rounded-full`} style={{ width: "75%" }}></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
