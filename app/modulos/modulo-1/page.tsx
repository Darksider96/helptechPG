import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function Module1() {
  return (
    <main>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/5">
        {/* Header com Navegação */}
        <section className="py-8 px-4 border-b border-border bg-card">
          <div className="container mx-auto">
            <Link
              href="/modulos"
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ChevronLeft size={20} />
              Voltar aos Módulos
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Módulo 1: Algoritmos</h1>
            <p className="text-lg text-muted-foreground">
              Aprenda os conceitos fundamentais de algoritmos, suas formas de representação e tipos de dados.
            </p>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Seção 1.1 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">1.1 Algoritmos</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">O que é um Algoritmo?</h3>
                  <p className="text-muted-foreground mb-4">
                    Um algoritmo é uma linguagem intermediária entre a linguagem humana e as linguagens de programação.
                    Ele é utilizado para representar a solução de um problema e descrever instruções a serem executadas
                    pelos computadores.
                  </p>
                  <div className="bg-secondary/30 border-l-4 border-primary p-4 rounded">
                    <p className="font-semibold text-foreground">Definição Formal:</p>
                    <p className="text-muted-foreground mt-2">
                      É a especificação de uma sequência ordenada de instruções, finitas e não-ambíguas, que deve ser
                      seguida para a solução de um determinado problema, garantindo a sua repetibilidade.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Algoritmos no Dia a Dia</h3>
                  <p className="text-muted-foreground mb-4">
                    Aplicamos o conceito de algoritmo diariamente sempre que estabelecemos um planejamento mental para
                    realizar uma determinada tarefa. Alguns exemplos:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Receitas culinárias</li>
                    <li>Manuais de instrução</li>
                    <li>Roteiros de realização de tarefas específicas</li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-foreground mb-3">Exemplo: Receita de Brigadeiro</h4>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-sm">
                    <li>
                      Separar os ingredientes: 1 lata de leite condensado, 1 colher de sopa de manteiga, 4 colheres de
                      sopa de chocolate em pó
                    </li>
                    <li>Colocar todos os ingredientes em uma panela</li>
                    <li>Misturar os ingredientes</li>
                    <li>Cozinhar a mistura em fogo médio até começar a soltar do fundo da panela</li>
                    <li>Desligar o fogo</li>
                    <li>Colocar o brigadeiro em refratário de vidro</li>
                    <li>Esperar o brigadeiro esfriar</li>
                    <li>Enrolar o brigadeiro em formato esférico</li>
                    <li>Passar o brigadeiro enrolado no granulado</li>
                    <li>Colocar o brigadeiro na forminha de papel</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Para que Serve um Algoritmo?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>É uma sequência de passos lógicos e finitos que permite solucionar problemas</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>
                        O objetivo de aprender a criar algoritmos é que este é a base de conhecimentos para as
                        linguagens de programação
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Em geral, existem muitas maneiras de resolver o mesmo problema</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Propriedades Essenciais</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Completo</p>
                      <p className="text-sm text-muted-foreground">
                        Todas as ações precisam ser descritas e devem ser únicas.
                      </p>
                    </div>
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Sem Redundância</p>
                      <p className="text-sm text-muted-foreground">
                        Um conjunto de instruções só pode ter uma única forma de ser interpretada.
                      </p>
                    </div>
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Determinístico</p>
                      <p className="text-sm text-muted-foreground">
                        Se as instruções forem executadas, o resultado esperado será sempre atingido.
                      </p>
                    </div>
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Finito</p>
                      <p className="text-sm text-muted-foreground">
                        As instruções precisam terminar após um número limitado de passos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 1.2 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">1.2 Formas de Representação</h2>

              <div className="space-y-8">
                <div>
                  <p className="text-muted-foreground mb-4">
                    Existem diversas formas de representação de algoritmos, mas não há uma forma considerada a melhor.
                    As principais diferenças estão no maior ou menor nível de detalhamento (grau de abstração).
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">1. Descrição Narrativa</h3>
                  <p className="text-muted-foreground mb-4">
                    Os algoritmos são expressos diretamente em linguagem natural, ou seja, a sequência de passos é
                    descrita em português.
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 mb-4">
                    <p className="font-semibold text-foreground mb-3">Exemplo: Cálculo da média de um aluno</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Obter as suas 2 notas de provas</li>
                      <li>Calcular a média aritmética</li>
                      <li>Se a média for maior ou igual a 7, o aluno foi aprovado</li>
                      <li>Senão o aluno foi reprovado</li>
                    </ul>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded border border-green-200 dark:border-green-800">
                      <p className="font-semibold text-green-900 dark:text-green-300 mb-2">✓ Aspecto Positivo</p>
                      <p className="text-muted-foreground">Não é necessário aprender novos conceitos.</p>
                    </div>
                    <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded border border-red-200 dark:border-red-800">
                      <p className="font-semibold text-red-900 dark:text-red-300 mb-2">✗ Aspecto Negativo</p>
                      <p className="text-muted-foreground">
                        Dá oportunidade para várias interpretações e ambiguidades.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">2. Fluxograma</h3>
                  <p className="text-muted-foreground mb-4">
                    É uma representação gráfica em que formas geométricas diferentes implicam ações distintas. É mais
                    precisa que a Descrição Narrativa.
                  </p>
                  <div className="bg-secondary p-6 rounded-lg mb-4">
                    <p className="font-semibold text-foreground mb-3">Elementos Gráficos:</p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>
                        <span className="font-semibold">○ Oval:</span> Início/Fim
                      </p>
                      <p>
                        <span className="font-semibold">◇ Losango:</span> Decisão/Condicional
                      </p>
                      <p>
                        <span className="font-semibold">▭ Retângulo:</span> Processo/Ação
                      </p>
                      <p>
                        <span className="font-semibold">→ Seta:</span> Fluxo de execução
                      </p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded border border-green-200 dark:border-green-800">
                      <p className="font-semibold text-green-900 dark:text-green-300 mb-2">✓ Aspecto Positivo</p>
                      <p className="text-muted-foreground">O entendimento de elementos gráficos é simples.</p>
                    </div>
                    <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded border border-red-200 dark:border-red-800">
                      <p className="font-semibold text-red-900 dark:text-red-300 mb-2">✗ Aspecto Negativo</p>
                      <p className="text-muted-foreground">Algoritmo resultante não é detalhado.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">3. Pseudocódigo (Portugol)</h3>
                  <p className="text-muted-foreground mb-4">
                    É rico em detalhes, como a definição dos tipos das variáveis usadas no algoritmo.
                  </p>
                  <div className="bg-slate-900 text-slate-50 p-6 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
                    <pre>{`Algoritmo <nome_do_algoritmo>
   <declaração_de_variáveis>
Início
   <corpo do algoritmo>
Fim`}</pre>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 mb-4">
                    <p className="font-semibold text-foreground mb-3">Exemplo: Cálculo da média de um aluno</p>
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm overflow-x-auto">
                      <pre>{`Algoritmo Calculo_Media
Var Nota1, Nota2, MEDIA: real;
Início
   Leia Nota1, Nota2;
   MEDIA ← (Nota1 + Nota2) / 2;
   Se MEDIA >= 7 então
      Escreva "Aprovado";
   Senão
      Escreva "Reprovado";
   Fim_se
Fim`}</pre>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded border border-green-200 dark:border-green-800">
                      <p className="font-semibold text-green-900 dark:text-green-300 mb-2">✓ Aspecto Positivo</p>
                      <p className="text-muted-foreground">Representação clara e detalhada.</p>
                    </div>
                    <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded border border-red-200 dark:border-red-800">
                      <p className="font-semibold text-red-900 dark:text-red-300 mb-2">✗ Aspecto Negativo</p>
                      <p className="text-muted-foreground">As regras devem ser aprendidas.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 1.3 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">1.3 Tipos de Dados</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Instruções X Dados</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Instruções</p>
                      <p className="text-sm text-muted-foreground">
                        Coordenam o funcionamento do computador, determinando a maneira como os dados devem ser
                        tratados.
                      </p>
                    </div>
                    <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Dados</p>
                      <p className="text-sm text-muted-foreground">
                        São as informações a serem processadas pelo computador.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Os Dados Podem Ser Do Tipo:</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">1. Dados Numéricos</h4>
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded border border-blue-200 dark:border-blue-800">
                          <p className="font-semibold text-foreground mb-2">Inteiros</p>
                          <p className="text-sm text-muted-foreground mb-3">
                            Números sem componentes decimais ou fracionários, positivos ou negativos.
                          </p>
                          <p className="text-xs font-mono text-muted-foreground">Exemplos: 10, 0, -10</p>
                        </div>
                        <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded border border-purple-200 dark:border-purple-800">
                          <p className="font-semibold text-foreground mb-2">Reais</p>
                          <p className="text-sm text-muted-foreground mb-3">
                            Números com componentes decimais ou fracionários, positivos ou negativos.
                          </p>
                          <p className="text-xs font-mono text-muted-foreground">Exemplos: 20.05, -15.2, 0.0</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">2. Dados Literais</h4>
                      <p className="text-muted-foreground mb-3">
                        Sequência de caracteres que podem ser letras, dígitos e símbolos especiais. São representados
                        delimitados por aspas (").
                      </p>
                      <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm">
                        <p>"AbCdefGHi" - literal de comprimento 9</p>
                        <p>"1.2" - literal de comprimento 3</p>
                        <p>"0" - literal de comprimento 1</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">3. Dados Lógicos</h4>
                      <p className="text-muted-foreground mb-3">
                        Usados para representar os dois únicos valores lógicos possíveis: Verdadeiro e Falso. Podem ser
                        representados também como: sim/não, 1/0, true/false.
                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded border border-green-200 dark:border-green-800">
                          <p className="font-mono text-foreground">V</p>
                          <p className="text-xs text-muted-foreground">Valor lógico verdadeiro</p>
                        </div>
                        <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded border border-red-200 dark:border-red-800">
                          <p className="font-mono text-foreground">F</p>
                          <p className="text-xs text-muted-foreground">Valor lógico falso</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exercícios */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">Exercícios do Módulo 1</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    1. Dentre os exemplos abaixo, não pode ser considerado um algoritmo:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Guia de instalação do Ubuntu</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Manual de instruções de uso de micro-ondas</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) Receita de sorvete</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) Cardápio de restaurante</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: d)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    2. A afirmação "O algoritmo é uma sequência de passos lógicos e infinitos e não-ambíguos que
                    permitem solucionar problemas" é:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Verdadeira</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Falsa</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: b)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    3. A afirmação "Um programa de computador é um algoritmo escrito em um formato compreensível pelo
                    computador" é:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Verdadeira</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Falsa</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: a)</p>
                </div>
              </div>
            </div>

            {/* Navegação */}
            <div className="flex gap-4 justify-between">
              <Link href="/modulos" className="text-primary hover:text-primary/80 transition-colors">
                ← Voltar aos Módulos
              </Link>
              <Link href="/modulos/modulo-2" className="text-primary hover:text-primary/80 transition-colors">
                Próximo Módulo →
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
