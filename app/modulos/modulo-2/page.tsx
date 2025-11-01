import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function Module2() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Módulo 2: Variáveis, Constantes e Operadores
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore variáveis, constantes, entrada/saída de dados e diferentes tipos de operadores.
            </p>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Seção 2.1 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">2.1 Constantes e Variáveis</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">O que é uma Constante?</h3>
                  <p className="text-muted-foreground mb-4">
                    Em programação, uma constante armazena um valor fixo, que NÃO mudará com o tempo de execução do
                    programa. O valor será definido uma única vez e jamais será alterado durante a execução da
                    aplicação.
                  </p>
                  <div className="bg-secondary/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold">Exemplos:</span>
                    </p>
                    <p className="text-sm text-muted-foreground">• π (pi): 3,1415926</p>
                    <p className="text-sm text-muted-foreground">• Velocidade da luz no vácuo: 299 792 458 m/s</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">O que é uma Variável?</h3>
                  <p className="text-muted-foreground mb-4">
                    É uma entidade destinada a guardar uma informação. Chama-se variável, pois o valor contido nesta
                    varia com o tempo, ou seja, não é um valor fixo.
                  </p>
                  <div className="space-y-3 mb-4">
                    <p className="text-muted-foreground">
                      • O conteúdo de uma variável pode ser alterado, consultado ou apagado quantas vezes forem
                      necessárias
                    </p>
                    <p className="text-muted-foreground">
                      • Ao alterar o conteúdo de uma variável, a informação anterior é perdida
                    </p>
                    <p className="text-muted-foreground">
                      • Uma variável possui três atributos: nome, tipo de dado e a informação por ela guardada
                    </p>
                  </div>

                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <p>VAR NOME :literal[50]</p>
                    <p> IDADE :inteiro</p>
                    <p> SALARIO :real</p>
                    <p> TEM_FILHOS :lógico</p>
                  </div>

                  <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg mb-4">
                    <p className="font-semibold text-foreground mb-3">Regras para Nomeação de Variáveis:</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>✓ Devem ser iniciadas sempre por uma letra</li>
                      <li>✓ Não devem conter caracteres especiais</li>
                      <li>✓ Não devem conter espaços em branco</li>
                      <li>✓ Não devem conter hífen (utilize underline _)</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Atribuição de Valores</h3>
                  <p className="text-muted-foreground mb-4">
                    É utilizada para atribuir um valor a uma variável, ou seja, para armazenar um determinado conteúdo
                    em uma variável. A operação é representada por uma seta apontando para a esquerda (←).
                  </p>
                  <div className="space-y-3">
                    <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm">
                      <p>variável ← constante (Ex.: idade ← 12)</p>
                      <p>variável ← variável (Ex.: preço ← valor)</p>
                      <p>variável ← expressão (Ex.: A ← B + C)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 2.2 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">2.2 Entrada e Saída de Dados</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Leia e Escreva</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Leia (Entrada de Dados)</p>
                      <p className="text-sm text-muted-foreground">
                        Instrução utilizada quando se deseja obter informações do usuário por meio do teclado.
                      </p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-2">Escreva (Saída de Dados)</p>
                      <p className="text-sm text-muted-foreground">
                        Instrução utilizada para mostrar informações na tela do computador.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-foreground mb-2">Sintaxe - Leia:</p>
                      <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm">
                        leia (variável);
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold text-foreground mb-2">Sintaxe - Escreva:</p>
                      <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm">
                        escreva (variável);
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Comentários</h3>
                  <p className="text-muted-foreground mb-3">
                    A inserção de comentários facilita a leitura do algoritmo por outros programadores e ajuda o próprio
                    programador a relembrar o código depois de um tempo.
                  </p>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">//comentário</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Exemplo Completo</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <pre>{`Algoritmo entrada_saida_dados
Início
   var nome :literal; //Cria a variável nome
   escreva ("Digite seu Nome"); //Solicita o nome
   leia (nome); //Lê e armazena na variável
   escreva ("Bom dia", nome); //Escreve mensagem
Fim`}</pre>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 2.3 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">2.3 Operadores</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">O que são Operadores?</h3>
                  <p className="text-muted-foreground mb-4">
                    Operadores são símbolos que representam atribuições, cálculos e ordem dos dados. As operações
                    possuem uma ordem de prioridades.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Tipos de Operadores</h3>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">1. Operadores Aritméticos</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Conjunto de símbolos que representa operações básicas da matemática.
                      </p>
                      <div className="bg-secondary p-4 rounded-lg mb-4">
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="font-semibold">+</p>
                            <p className="text-muted-foreground">Adição</p>
                          </div>
                          <div>
                            <p className="font-semibold">-</p>
                            <p className="text-muted-foreground">Subtração</p>
                          </div>
                          <div>
                            <p className="font-semibold">*</p>
                            <p className="text-muted-foreground">Multiplicação</p>
                          </div>
                          <div>
                            <p className="font-semibold">/</p>
                            <p className="text-muted-foreground">Divisão</p>
                          </div>
                          <div>
                            <p className="font-semibold">%</p>
                            <p className="text-muted-foreground">Resto/Módulo</p>
                          </div>
                          <div>
                            <p className="font-semibold">++</p>
                            <p className="text-muted-foreground">Incremento</p>
                          </div>
                          <div>
                            <p className="font-semibold">--</p>
                            <p className="text-muted-foreground">Decremento</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                        <p className="font-semibold text-foreground mb-2">Ordem de Prioridade:</p>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>1. Expressões dentro de parênteses</li>
                          <li>2. *, /, %</li>
                          <li>3. +, -</li>
                          <li>4. Da esquerda para a direita com mesma prioridade</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">2. Operadores de Atribuição</h4>
                      <div className="bg-secondary p-4 rounded-lg">
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="font-semibold">=</span> - Atribuição simples
                          </p>
                          <p>
                            <span className="font-semibold">+=</span> - Atribuição com adição
                          </p>
                          <p>
                            <span className="font-semibold">-=</span> - Atribuição com subtração
                          </p>
                          <p>
                            <span className="font-semibold">*=</span> - Atribuição com multiplicação
                          </p>
                          <p>
                            <span className="font-semibold">/=</span> - Atribuição com divisão
                          </p>
                          <p>
                            <span className="font-semibold">%=</span> - Atribuição com módulo
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">3. Operadores Relacionais</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Utilizados para comparar valores entre variáveis. O retorno é sempre um valor booleano (V/F).
                      </p>
                      <div className="bg-secondary p-4 rounded-lg">
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="font-semibold">==</span> - Igual
                          </p>
                          <p>
                            <span className="font-semibold">!=</span> ou <span className="font-semibold">{`<>`}</span> -
                            Diferente
                          </p>
                          <p>
                            <span className="font-semibold">{`>`}</span> - Maior
                          </p>
                          <p>
                            <span className="font-semibold">{`<`}</span> - Menor
                          </p>
                          <p>
                            <span className="font-semibold">{`>=`}</span> - Maior ou Igual
                          </p>
                          <p>
                            <span className="font-semibold">{`<=`}</span> - Menor ou Igual
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">4. Operadores Lógicos</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Fazem comparações para avaliar expressões. O retorno é sempre um valor booleano (V/F).
                      </p>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-secondary p-4 rounded-lg">
                          <p className="font-semibold text-foreground mb-2">AND (E)</p>
                          <p className="text-xs text-muted-foreground">Ambas as condições devem ser verdadeiras</p>
                        </div>
                        <div className="bg-secondary p-4 rounded-lg">
                          <p className="font-semibold text-foreground mb-2">OR (OU)</p>
                          <p className="text-xs text-muted-foreground">Apenas uma condição deve ser verdadeira</p>
                        </div>
                        <div className="bg-secondary p-4 rounded-lg">
                          <p className="font-semibold text-foreground mb-2">NOT (NÃO)</p>
                          <p className="text-xs text-muted-foreground">Inverte o valor da condição</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exercícios */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">Exercícios do Módulo 2</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    1. É um nome válido para a declaração de uma variável:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) *nome</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) data de nascimento</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) data_de_inicio</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) 1ºnumero</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) novo-salario</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: c)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    2. São comando utilizados nos algoritmos para representar as instruções de entrada e saída de dados:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Entrada; Saída</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Open; Close</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) Leia; Escreva</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) Informe; Leia</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) Escreva; Importe</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: c)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">3. São tipos de operadores, exceto:</p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Aritméticos</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Lógicos</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) Relacionais</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) Interpretativos</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) De atribuição</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: d)</p>
                </div>
              </div>
            </div>

            {/* Navegação */}
            <div className="flex gap-4 justify-between">
              <Link href="/modulos/modulo-1" className="text-primary hover:text-primary/80 transition-colors">
                ← Módulo Anterior
              </Link>
              <Link href="/modulos/modulo-3" className="text-primary hover:text-primary/80 transition-colors">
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
