import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function Module3() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Módulo 3: Estruturas de Seleção</h1>
            <p className="text-lg text-muted-foreground">
              Domine as estruturas condicionais If/Else e Switch/Case para controlar o fluxo de execução.
            </p>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Seção 3.1 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">3.1 Estruturas de Seleção</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">O que são?</h3>
                  <p className="text-muted-foreground mb-4">
                    Também conhecidas como Estruturas Condicionais, são comandos que auxiliam no direcionamento da
                    sequência de execução de um programa por meio da avaliação de condições lógicas.
                  </p>
                  <div className="bg-secondary/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Um algoritmo condicional permite a escolha de um grupo de ações a ser executado quando
                      determinadas condições, representadas por expressões lógicas, são ou não satisfeitas.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Para que Servem?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Permitem alterar o Fluxo de Execução do algoritmo</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>Selecionam qual parte deve ser executada</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>A "decisão" é tomada a partir de uma condição que resulta em: verdadeiro ou falso</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Tipos de Estruturas de Seleção</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• If/Else (Se/Então)</li>
                    <li>• Switch/Case (Escolha/Caso)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Seção 3.2 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">3.2 Estrutura de Seleção IF/ELSE</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Classificação</h3>
                  <ul className="space-y-2 text-muted-foreground ml-4">
                    <li>• Simples</li>
                    <li>• Compostas</li>
                    <li>• Aninhadas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">1. Estrutura Simples</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Se <condição>
   Então <instruções>;
FimSe`}</pre>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Se a condição for satisfeita (verdadeira), executa as instruções. Caso contrário, segue o código
                    após o FimSe.
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="font-semibold text-foreground mb-3">Exemplo: Verifica se X é menor que Y</p>
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm">
                      <pre>{`Algoritmo verifica_numero
Início
   var x, y :inteiro
   x ← 10
   y ← 20
   Se (x < y) Então
      Escreva "X é menor que Y.";
   FimSe
Fim`}</pre>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">2. Estrutura Composta</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Se <condição> Então
   <instruções>;
Senão
   <instruções>
FimSe`}</pre>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Se a condição for verdadeira, executa as instruções do IF. Se for falsa, executa as instruções do
                    ELSE.
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="font-semibold text-foreground mb-3">Exemplo: Compara X e Y</p>
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm">
                      <pre>{`Algoritmo verifica_numero
Início
   var x, y :inteiro
   x ← 30
   y ← 20
   Se (x < y) Então
      Escreva "X é menor que Y.";
   Senão
      Escreva "X é maior que Y.";
   FimSe
Fim`}</pre>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">3. Estrutura Aninhada</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4">
                    <pre>{`Se <condição> Então
   Se <condição> Então
      <instruções>;
   FimSe
Senão
   <instruções>;
FimSe`}</pre>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    É utilizada quando é necessário realizar várias comparações. Também é conhecida como seleção
                    "encadeada".
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="font-semibold text-foreground mb-3">Exemplo: Cálculo de novo salário</p>
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm text-xs">
                      <pre>{`Algoritmo novo_salario
Início
   var salario, novo_salario :real
   Se (salario < 500) Então
      novo_salario ← salario * 1.20;
   Senão
      Se (salario <= 1000) Então
         novo_salario ← salario * 1.10;
      Senão
         novo_salario ← salario * 1.05;
      FimSe
   FimSe
Fim`}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seção 3.3 */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">3.3 Estrutura de Seleção SWITCH/CASE</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Para que Serve?</h3>
                  <p className="text-muted-foreground">
                    É utilizada quando é necessário testar a mesma variável com uma série de valores (várias vezes). A
                    principal vantagem é que evita uma série de testes com o comando IF/SE encadeado.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Estrutura Padrão</h3>
                  <div className="bg-slate-900 text-slate-50 p-4 rounded-lg font-mono text-sm mb-4 overflow-x-auto">
                    <pre>{`Escolha <condição>
   Caso1: <expressão>
      <instruções>;
      Pare;
   Caso2: <expressão>
      <instruções>;
      Pare;
   Senão:
      <instruções>;
      Pare;
FimEscolha`}</pre>
                  </div>

                  <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg mb-4">
                    <p className="font-semibold text-foreground mb-3">Características Importantes:</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• A variável testada deve ser sempre do tipo inteiro ou literal</li>
                      <li>• O BREAK/PARE força a saída do SWITCH</li>
                      <li>• Sem o BREAK, todos os CASE serão testados</li>
                      <li>• O DEFAULT/SENÃO é opcional e define um fluxo alternativo</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Exemplo: Classificação por Sexo</h3>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="bg-slate-900 text-slate-50 p-4 rounded font-mono text-sm overflow-x-auto">
                      <pre>{`Algoritmo informa_sexo
Início
   var sexo :literal
   Escolha (sexo)
      Caso ("F"):
         Escreva "Sexo feminino";
         Pare;
      Caso ("M"):
         Escreva "Sexo masculino";
         Pare;
   FimEscolha
Fim`}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exercícios */}
            <div className="mb-12 bg-card border border-border rounded-lg p-8">
              <h2 className="text-3xl font-bold text-foreground mb-6">Exercícios do Módulo 3</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    1. Qual das alterativas abaixo contém apenas Estruturas de Seleção:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) For; If/Else</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) If/Else; Switch/Case</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) While; Switch/Case</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) While; If/Else</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q1" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) Do/While; While</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: b)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    2. A estrutura de seleção aninhada também é conhecida como:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Estruturada</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Combinada</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) Encadeada</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) Distribuída</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q2" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) Interpretada</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: c)</p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <p className="font-semibold text-foreground mb-2">
                    3. Na estrutura de seção Switch/Case a variável a ser testada deve ser sempre do tipo:
                  </p>
                  <div className="space-y-2 ml-4">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">a) Inteiro ou Lógica</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">b) Inteiro ou Real</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">c) Inteiro ou Literal</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">d) Lógica ou Literal</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="q3" className="w-4 h-4" />
                      <span className="text-muted-foreground">e) Literal</span>
                    </label>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-3 font-semibold">Gabarito: c)</p>
                </div>
              </div>
            </div>

            {/* Navegação */}
            <div className="flex gap-4 justify-between">
              <Link href="/modulos/modulo-2" className="text-primary hover:text-primary/80 transition-colors">
                ← Módulo Anterior
              </Link>
              <Link href="/modulos/modulo-4" className="text-primary hover:text-primary/80 transition-colors">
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
