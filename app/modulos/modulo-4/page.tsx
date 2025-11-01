import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function Module4() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Módulo 4: Estruturas de Repetição</h1>
            <p className="text-lg text-muted-foreground">
              Aprenda loops e estruturas de repetição: For, While e Do/While.
            </p>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Seção 4.1 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">4.1 Estruturas de Repetição</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">O que são?</h3>
                  <p className="text-muted-foreground mb-4">
                    São comandos que permitem que uma sequência de instruções seja executada várias vezes até que uma
                    condição seja satisfeita.
                  </p>
                  <div className="bg-secondary/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Se uma instrução ou uma sequência de instruções precisa ser executada várias vezes, deve-se
                      utilizar uma estrutura de repetição.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Para que Servem?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Repetir um conjunto de instruções sem escrevê-las várias vezes</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>
                        Permitir que um trecho do algoritmo seja repetido um número determinado ou indeterminado de
                        vezes
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Também são chamadas de Laços ou Loops</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Funcionamento</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Envolvem a avaliação de uma condição (teste)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Se falso: não inicia ou encerra a repetição</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Se verdadeiro: inicia ou reinicia a execução</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Única exceção: Do/While não avalia antes de iniciar</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Tipos de Estruturas de Repetição</h3>
                  <ul className="space-y-2 text-muted-foreground ml-4">
                    <li>• For (Para/Faça)</li>
                    <li>• While (Enquanto/Faça)</li>
                    <li>• Do/While (Faça/Enquanto)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Seção 4.2 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">4.2 Estrutura de Repetição FOR</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Características</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Deve ser usada quando o número exato de repetições é conhecido</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Utiliza uma variável de controle do tipo Inteiro ou Literal</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Estrutura Padrão</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Para <valor> Até <condição> Faça
{
   <instruções>
}
FimPara`}</pre>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Nota: Ao invés de incremento pode ser feito um decremento do valor da variável de inicialização.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Como Funciona?</h3>
                  <div className="space-y-3">
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Variável de Inicialização</p>
                      <p className="text-sm text-muted-foreground">
                        Comando de atribuição que inicia uma variável de controle. É executada apenas uma vez.
                      </p>
                    </div>
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Condição</p>
                      <p className="text-sm text-muted-foreground">
                        Determina o final do laço. É verificada antes da execução. Se for Verdadeira, executa. Se for
                        Falsa, finaliza.
                      </p>
                    </div>
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Incremento/Decremento</p>
                      <p className="text-sm text-muted-foreground">
                        É executado sempre no final do laço, mudando o valor da variável a cada repetição.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Exemplo: Imprimir números de 1 a 100</h3>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm">
                      <pre>{`Algoritmo Imprimir_numeros_de_1_a_100
Início
   var contador :inteiro;
   Para contador ← 1 Até 100 Faça
      Escreva (contador);
   FimPara
Fim`}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 4.3 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">4.3 Estrutura de Repetição WHILE</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Características</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>É a estrutura de repetição mais simples</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Ideal para situações em que não se sabe o número exato de repetições</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Pode ser utilizado para substituir laços FOR</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Estrutura Padrão</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Enquanto <condição> Faça
{
    <instruções>
}
FimEnquanto`}</pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Como Funciona?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>A condição é validada antes de cada repetição do laço</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Enquanto a condição for Verdadeira, o bloco é executado</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Quando a condição se torna Falsa, o laço é finalizado</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Exemplo: Imprimir números de 1 a 10</h3>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm">
                      <pre>{`Algoritmo Imprimir_numeros_de_1_a_10
Início
   var contador :inteiro;
   contador← 1
   Enquanto (contador < 10) Faça
      Escreva contador;
      contador ← contador +1
   FimEnquanto
Fim`}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 4.4 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">4.4 Estrutura de Repetição DO/WHILE</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Características</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Testa a condição apenas no final do comando</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>É assegurado que as instruções serão executadas pelo menos uma vez</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>A diferença para While: a condição é verificada após a execução</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Estrutura Padrão</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Faça
{
    <instruções>
} Enquanto <condição>;`}</pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Como Funciona?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Na primeira vez, todas as instruções são executadas, independente da condição</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Somente após a primeira execução é que a expressão é testada</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Depois, só executa novamente se a condição for Verdadeira</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Exemplo: Imprimir números de 1 a 10</h3>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm">
                      <pre>{`Algoritmo Imprimir_numeros_de_1_a_10
Início
   var contador :inteiro;
   contador ← 1
   Faz
      Escreva contador;
      contador ← contador +1
   Enquanto (contador < 10);
Fim`}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exercícios */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">Exercícios do Módulo 4</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    1. A afirmação "A estrutura de repetição While deve ser usada quando o número exato de repetições
                    não é conhecido" é:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Verdadeira</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Falsa</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: a)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    2. A afirmação "Na estrutura de repetição While, a condição é validada antes de cada repetição do
                    laço" é:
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
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: a)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    3. A única Estrutura de Repetição que não realiza a avaliação da condição antes de iniciar é:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Do/While</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) While</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) If/Else</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) For</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) Switch/Case</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: a)</p>
                </div>
              </div>
            </div>

            {/* Navegação */}
            <div className="flex gap-4 justify-between">
              <Link href="/modulos/modulo-3" className="text-primary hover:text-primary/80 transition-colors">
                ← Módulo Anterior
              </Link>
              <Link href="/modulos" className="text-primary hover:text-primary/80 transition-colors">
                Voltar aos Módulos
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
