"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, Zap, Brain, BookOpen } from "lucide-react"
import { useState } from "react"

const modules = [
  {
    id: 1,
    title: "Módulo 1: Algoritmos",
    description: "Fundamentos de Algoritmos e Representação",
    difficulty: "Iniciante",
    topics: [
      "O que é um Algoritmo",
      "Algoritmos no dia a dia",
      "Propriedades essenciais",
      "Formas de Representação (Narrativa, Fluxograma, Pseudocódigo)",
      "Tipos de Dados (Numérico, Literal, Lógico)",
    ],
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    exercises: 12,
    concepts: [
      {
        title: "Conceito: O que é um Algoritmo?",
        content:
          "Um algoritmo é uma sequência ordenada, finita e não-ambígua de instruções que deve ser seguida para solucionar um determinado problema. É uma linguagem intermediária entre a linguagem humana e as linguagens de programação.",
      },
      {
        title: "Propriedades Essenciais",
        content:
          "Um algoritmo deve ser: (1) Completo - todas as ações descritas e únicas; (2) Sem redundância - só uma forma de interpretação; (3) Determinístico - resultado sempre igual se instruções forem executadas; (4) Finito - deve terminar após número limitado de passos.",
      },
      {
        title: "Formas de Representação",
        content:
          "Descrição Narrativa (linguagem natural), Fluxograma (representação gráfica com símbolos), Pseudocódigo (linguagem estruturada com detalhes de implementação). Cada uma tem vantagens e desvantagens conforme o contexto.",
      },
    ],
  },
  {
    id: 2,
    title: "Módulo 2: Variáveis, Constantes e Operadores",
    description: "Dados, Entrada/Saída e Operações",
    difficulty: "Iniciante",
    topics: [
      "Constantes e Variáveis",
      "Atribuição de valores",
      "Entrada e Saída de dados",
      "Operadores Aritméticos",
      "Operadores Lógicos e Relacionais",
    ],
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    exercises: 22,
    concepts: [
      {
        title: "Constantes vs Variáveis",
        content:
          "Constantes armazenam valores fixos que NÃO mudam (ex: PI = 3.14159). Variáveis armazenam informações que podem variar (ex: idade, nome). Uma variável possui 3 atributos: nome, tipo de dado e informação armazenada.",
      },
      {
        title: "Operadores Aritméticos",
        content:
          "Símbolos para operações matemáticas: + (adição), - (subtração), * (multiplicação), / (divisão), % (módulo), ++ (incremento), -- (decremento). Seguem ordem de prioridade: parênteses, multiplicação/divisão, adição/subtração.",
      },
      {
        title: "Operadores Lógicos",
        content:
          "E/AND (ambas verdadeiras), OU/OR (pelo menos uma verdadeira), NÃO/NOT (inverte resultado). Retornam sempre valores booleanos (verdadeiro/falso). Implementam lógica booleana para avaliação de expressões.",
      },
    ],
  },
  {
    id: 3,
    title: "Módulo 3: Estruturas de Seleção",
    description: "Decisões e Fluxo Condicional",
    difficulty: "Intermediário",
    topics: [
      "Estruturas If/Else (Simples, Compostas, Aninhadas)",
      "Estruturas Switch/Case",
      "Avaliação de Condições",
      "Fluxo de Execução",
    ],
    icon: Brain,
    color: "from-pink-500 to-red-500",
    exercises: 18,
    concepts: [
      {
        title: "If/Else Simples",
        content:
          "Executa um bloco de instruções apenas se a condição for verdadeira. Se for falsa, pula para o próximo comando. Sintaxe: Se (condição) Então {instruções} FimSe",
      },
      {
        title: "If/Else Composto",
        content:
          "Executa um bloco se a condição for verdadeira, ou outro bloco se for falsa. Sintaxe: Se (condição) Então {instruções} Senão {outras instruções} FimSe",
      },
      {
        title: "Switch/Case",
        content:
          "Testa uma variável contra múltiplos valores. Melhor que If/Else aninhados. A variável deve ser inteiro ou literal. Cada case executa até encontrar um BREAK/PARE. DEFAULT é opcional para casos não atendidos.",
      },
    ],
  },
  {
    id: 4,
    title: "Módulo 4: Estruturas de Repetição",
    description: "Laços e Iterações",
    difficulty: "Intermediário",
    topics: [
      "For - número conhecido de repetições",
      "While - enquanto condição verdadeira",
      "Do/While - executa pelo menos uma vez",
      "Controle de Laços",
    ],
    icon: Code2,
    color: "from-purple-500 to-indigo-500",
    exercises: 19,
    concepts: [
      {
        title: "For - Repetições Contadas",
        content:
          "Usado quando se conhece o número exato de repetições. Componentes: variável de inicialização, condição (testada antes), incremento/decremento (executado ao final). Sintaxe: Para (inicialização; condição; incremento) Faça {instruções} FimPara",
      },
      {
        title: "While - Repetições Indefinidas",
        content:
          "A estrutura mais simples. A condição é testada ANTES de cada repetição. Enquanto for verdadeira, repete o bloco. Ideal quando não se sabe o número exato de repetições. Sintaxe: Enquanto (condição) Faça {instruções} FimEnquanto",
      },
      {
        title: "Do/While - Primeira Execução Garantida",
        content:
          "ÚNICA estrutura que testa a condição APÓS executar. Isso garante que as instruções sejam executadas PELO MENOS UMA VEZ. Sintaxe: Faça {instruções} Enquanto (condição);",
      },
    ],
  },
]

export function Exercises() {
  const [expandedModule, setExpandedModule] = useState<number | null>(null)

  return (
    <section id="exercises" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-balance">Lógica de Programação</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Aprenda os fundamentos da programação através de 4 módulos estruturados, desde algoritmos básicos até
            estruturas avançadas de repetição
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module) => {
            const Icon = module.icon
            const isExpanded = expandedModule === module.id

            return (
              <Card key={module.id} className="overflow-hidden hover:shadow-lg transition-all hover:border-primary/50">
                <div
                  className={`bg-gradient-to-br ${module.color} p-6 text-white`}
                  onClick={() => setExpandedModule(isExpanded ? null : module.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setExpandedModule(isExpanded ? null : module.id)
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{module.title}</h3>
                      <p className="text-white/90">{module.description}</p>
                    </div>
                    <Icon size={32} className="flex-shrink-0 ml-4" />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                    <div>
                      <p className="text-xs text-foreground/60">Nível</p>
                      <p className="text-sm font-semibold text-foreground">{module.difficulty}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-foreground/60">Tópicos</p>
                      <p className="text-2xl font-bold text-primary">{module.topics.length}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-foreground/60">Exercícios</p>
                      <p className="text-2xl font-bold text-accent">{module.exercises}</p>
                    </div>
                  </div>

                  {/* Tópicos do módulo */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-foreground/60 uppercase mb-3">Tópicos Principais</p>
                    <ul className="space-y-2">
                      {module.topics.map((topic) => (
                        <li key={topic} className="text-sm text-foreground/80 flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isExpanded && (
                    <div className="mb-6 pt-6 border-t border-border space-y-4">
                      <p className="text-xs font-semibold text-foreground/60 uppercase">Conceitos-Chave</p>
                      {module.concepts.map((concept, index) => (
                        <div key={index} className="bg-accent/10 rounded-lg p-4 border border-accent/20">
                          <p className="font-semibold text-foreground mb-2">{concept.title}</p>
                          <p className="text-sm text-foreground/80">{concept.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    onClick={() => setExpandedModule(isExpanded ? null : module.id)}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    {isExpanded ? "Ver Menos" : "Explorar Módulo"}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Seção de chamada para quizzes */}
        <div className="mt-16 bg-accent/10 rounded-lg p-8 border border-accent/20">
          <h3 className="text-2xl font-bold mb-4">Teste Seus Conhecimentos</h3>
          <p className="text-foreground/80 mb-6 max-w-2xl">
            Após estudar cada módulo, responda aos exercícios práticos e quizzes para consolidar seu aprendizado. Comece
            com questões de múltipla escolha e avance para desafios de codificação.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Acessar Exercícios Completos
          </Button>
        </div>
      </div>
    </section>
  )
}
