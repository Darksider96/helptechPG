import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle } from "lucide-react"

const roadmapStages = [
  {
    stage: "Fundamentos",
    technologies: ["JavaScript", "HTML & CSS", "Git"],
    completed: true,
  },
  {
    stage: "Frontend",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    completed: true,
  },
  {
    stage: "Backend",
    technologies: ["Node.js", "Express", "Banco de Dados"],
    completed: false,
  },
  {
    stage: "Full-Stack",
    technologies: ["Next.js", "APIs REST", "DevOps"],
    completed: false,
  },
]

export function Roadmap() {
  return (
    <section id="roadmap" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Roadmap de Aprendizado</h2>
          <p className="text-lg text-foreground/70">
            Siga este caminho estruturado para se tornar um desenvolvedor completo
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {roadmapStages.map((item, index) => (
              <div key={item.stage} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${item.completed ? "bg-primary text-primary-foreground" : "bg-border text-foreground"}`}
                  >
                    {item.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </div>
                  {index < roadmapStages.length - 1 && <div className="w-1 h-24 bg-border mt-2"></div>}
                </div>

                <Card className={`flex-1 p-6 ${item.completed ? "border-primary/50 bg-primary/5" : ""}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{item.stage}</h3>
                    {item.completed && (
                      <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                        Concluído
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold text-accent bg-accent/20 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
