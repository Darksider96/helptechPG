"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Question {
  id: number
  question: string
  options: string[]
  correct: string
  module: string
}

const quizData: Question[] = [
  // Módulo 1 - Algoritmos
  {
    id: 1,
    question: "Dentre os exemplos abaixo, não pode ser considerado um algoritmo:",
    options: [
      "a) Guia de instalação do Ubuntu",
      "b) Manual de instruções de uso de micro-ondas",
      "c) Receita de sorvete",
      "d) Cardápio de restaurante",
    ],
    correct: "d",
    module: "Módulo 1 - Algoritmos",
  },
  {
    id: 2,
    question:
      'A afirmação "O algoritmo é uma sequência de passos lógicos e infinitos e não-ambíguos que permitem solucionar problemas" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 1 - Algoritmos",
  },
  {
    id: 3,
    question:
      'A afirmação "Um programa de computador é um algoritmo escrito em um formato compreensível pelo computador" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 1 - Algoritmos",
  },
  // Módulo 1 - Formas de Representação
  {
    id: 4,
    question: "As formas de representação de algoritmo mais conhecidas são?",
    options: [
      "a) Fluxograma, Descrição narrativa, Pseudocódigo",
      "b) Diagrama de classe, Fluxograma, Pseudocódigo",
      "c) Pseudocódigo, Prototipagem, Fluxograma",
      "d) Pseudocódigo, Fluxograma, Modelagem de dados",
      "e) Descrição narrativa, prototipagem, fluxograma",
    ],
    correct: "a",
    module: "Módulo 1 - Formas de Representação",
  },
  {
    id: 5,
    question:
      'A afirmação "É um consenso entre os programadores que a melhor forma de representação de um algoritmo é a descrição narrativa" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 1 - Formas de Representação",
  },
  {
    id: 6,
    question:
      'A afirmação "O fluxograma utiliza símbolos específicos, que podem variar de acordo com a ferramenta, para representar graficamente os algoritmos" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 1 - Formas de Representação",
  },
  // Módulo 1 - Tipos de Dados
  {
    id: 7,
    question: "Os tipos de dados podem ser:",
    options: [
      "a) Inteiro, Literal, Lógico",
      "b) Numérico, Literal, Lógico",
      "c) Literal, Caractere, Imagem",
      "d) Real, Caractere, Lógico",
      "e) Numérico, Imagem, Caractere",
    ],
    correct: "b",
    module: "Módulo 1 - Tipos de Dados",
  },
  {
    id: 8,
    question: "O tipo de dado Lógico pode assumir os valores: verdadeiro, falso e zero.",
    options: ["a) Verdadeiro", "b) Falso"],
    correct: "b",
    module: "Módulo 1 - Tipos de Dados",
  },
  {
    id: 9,
    question: "O tipo de dado literal é uma sequência de caracteres que podem ser:",
    options: [
      "a) Somente letras",
      "b) Somente letras e números",
      "c) Somente letras e caracteres especiais",
      "d) Letras, números e caracteres especiais",
      "e) Somente caracteres especiais e números",
    ],
    correct: "d",
    module: "Módulo 1 - Tipos de Dados",
  },
  // Módulo 2 - Constantes e Variáveis
  {
    id: 10,
    question: 'A afirmação "Uma constante armazena um valor fixo, que mudará com o tempo de execução do programa" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 2 - Constantes e Variáveis",
  },
  {
    id: 11,
    question: "É um nome válido para a declaração de uma variável:",
    options: ["a) *nome", "b) data de nascimento", "c) data_de_inicio", "d) 1ºnumero", "e) novo-salario"],
    correct: "c",
    module: "Módulo 2 - Constantes e Variáveis",
  },
  {
    id: 12,
    question:
      'A afirmação "O conteúdo de uma variável pode ser alterado, consultado ou apagado quantas vezes forem necessárias no algoritmo" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 2 - Constantes e Variáveis",
  },
  // Módulo 2 - Entrada e Saída
  {
    id: 13,
    question: "São comando utilizados nos algoritmos para representar as instruções de entrada e saída de dados:",
    options: ["a) Entrada; Saída", "b) Open; Close", "c) Leia; Escreva;", "d) Informe; Leia", "e) Escreva; Importe"],
    correct: "c",
    module: "Módulo 2 - Entrada e Saída",
  },
  {
    id: 14,
    question: "Qual alternativa abaixo corresponde a uma maneira adequada de inserir comentários em algoritmos:",
    options: ["a) *comentário*", 'b) "comentário"', "c) !comentário", "d) %comentário", "e) //comentário"],
    correct: "e",
    module: "Módulo 2 - Entrada e Saída",
  },
  {
    id: 15,
    question:
      'A afirmação "É utilizada quando se deseja obter informações do usuário por meio do teclado" se refere a instrução de:',
    options: ["a) Entrada de dados (Leia)", "b) Saída de dados (Escreva)"],
    correct: "a",
    module: "Módulo 2 - Entrada e Saída",
  },
  // Módulo 2 - Operadores
  {
    id: 16,
    question: "São tipos de operadores, exceto:",
    options: ["a) Aritméticos", "b) Lógicos", "c) Relacionais", "d) Interpretativos", "e) De atribuição"],
    correct: "d",
    module: "Módulo 2 - Operadores",
  },
  {
    id: 17,
    question:
      'A afirmação "É um conjunto de símbolos que representa as operações básicas da matemática, como somar e subtrair" se refere a que tipo de operador:',
    options: ["a) Lógico", "b) Relacional", "c) De atribuição", "d) Booleano", "e) Aritmético"],
    correct: "e",
    module: "Módulo 2 - Operadores",
  },
  {
    id: 18,
    question: "São exemplos de operadores de atribuição, exceto:",
    options: ["a) +=", "b) *=", "c) %=", "d) #=", "e) ="],
    correct: "d",
    module: "Módulo 2 - Operadores",
  },
  {
    id: 19,
    question: "Qual opção abaixo contém apenas tipos de operadores lógicos:",
    options: [
      "a) Conjunção, negação, afirmação",
      "b) Conjunção, afirmação, disjunção",
      "c) Conjunção, disjunção, negação",
      "d) Afirmação, disjunção, negação",
      "e) Conjunção, abdução, disjunção",
    ],
    correct: "c",
    module: "Módulo 2 - Operadores",
  },
  {
    id: 20,
    question: "São exemplos de operadores relacionais, exceto:",
    options: ["a) <>", "b) !=", "c) =", "d) =="],
    correct: "c",
    module: "Módulo 2 - Operadores",
  },
  // Módulo 3 - Estruturas de Seleção
  {
    id: 21,
    question: "Qual das alterativas abaixo contém apenas Estruturas de Seleção:",
    options: [
      "a) For; If/Else",
      "b) If/Else; Switch/Case",
      "c) While; Switch/Case",
      "d) While; If/Else",
      "e) Do/While; While",
    ],
    correct: "b",
    module: "Módulo 3 - Estruturas de Seleção",
  },
  {
    id: 22,
    question:
      'A afirmação "Um algoritmo sequencial permite a escolha de um grupo de ações a ser executado quando determinadas condições, representadas por expressões lógicas, são ou não satisfeitas" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 3 - Estruturas de Seleção",
  },
  {
    id: 23,
    question:
      'A afirmação "As estruturas de seleção permitem alterar o Fluxo de Execução do algoritmo, de forma a selecionar qual parte deve ser executada" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 3 - Estruturas de Seleção",
  },
  // Módulo 3 - If/Else
  {
    id: 24,
    question: "A estrutura de seleção IF pode ser classificada em:",
    options: [
      "a) Simples; Composta; Refinada",
      "b) Simples; Composta; Derivada",
      "c) Simples, Composta; Aninhada",
      "d) Simples; Derivada; Aninhada",
      "e) Composta; Derivada; Aninhada",
    ],
    correct: "c",
    module: "Módulo 3 - If/Else",
  },
  {
    id: 25,
    question:
      'A afirmação "Na estrutura de seleção If/Else a condição é verificada a cada passagem pela estrutura Else", é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 3 - If/Else",
  },
  {
    id: 26,
    question: "A estrutura de seleção aninhada também é conhecida como:",
    options: ["a) Estruturada", "b) Combinada", "c) Encadeada", "d) Distribuída", "e) Interpretada"],
    correct: "c",
    module: "Módulo 3 - If/Else",
  },
  // Módulo 3 - Switch/Case
  {
    id: 27,
    question:
      'A afirmação "A estrutura de seleção Switch/Case é utilizada quando é necessário testar a mesma variável várias vezes" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 3 - Switch/Case",
  },
  {
    id: 28,
    question: "Na estrutura de seção Switch/Case a variável a ser testada deve ser sempre do tipo:",
    options: [
      "a) Inteiro ou Lógica",
      "b) Inteiro ou Real",
      "c) Inteiro ou Literal",
      "d) Lógica ou Literal",
      "e) Literal",
    ],
    correct: "c",
    module: "Módulo 3 - Switch/Case",
  },
  {
    id: 29,
    question: 'A afirmativa "O comando BREAK é utilizado para forçar a repetição do SWITCH ao se entrar em um CASE" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 3 - Switch/Case",
  },
  // Módulo 4 - Estruturas de Repetição
  {
    id: 30,
    question:
      'A afirmação "São comandos que permitem que uma sequência de instruções seja executada várias vezes enquanto uma condição é satisfeita (verdadeira)" se refere a:',
    options: [
      "a) Estruturas de Seleção",
      "b) Estruturas de Repetição",
      "c) Estruturas de Inicialização",
      "d) Estruturas de Condição",
      "e) Estruturas de Comparação",
    ],
    correct: "b",
    module: "Módulo 4 - Estruturas de Repetição",
  },
  {
    id: 31,
    question: "Dentre as opções abaixo, qual contém apenas Estruturas de Repetição?",
    options: [
      "a) For; While; If",
      "b) For; Do/While; Switch/Case",
      "c) For; While; Do/While",
      "d) While; If/Else; Do/While",
      "e) While; If/Else; Switch/Case",
    ],
    correct: "c",
    module: "Módulo 4 - Estruturas de Repetição",
  },
  {
    id: 32,
    question:
      'A afirmação "As estruturas de repetição envolvem a avaliação de uma condição (teste) que resulta em valores Verdadeiros ou Falsos" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - Estruturas de Repetição",
  },
  {
    id: 33,
    question: "As Estruturas de Repetição também são chamadas de:",
    options: ["a) Voltas/Enlaces", "b) Laços/Enlaces", "c) Reenvio/Loops", "d) Laços/Loops", "e) Recorrência/Loops"],
    correct: "d",
    module: "Módulo 4 - Estruturas de Repetição",
  },
  {
    id: 34,
    question: "A única Estrutura de Repetição que não realiza a avaliação da condição antes de iniciar é:",
    options: ["a) Do/While", "b) While", "c) If/Else", "d) For", "e) Switch/Case"],
    correct: "a",
    module: "Módulo 4 - Estruturas de Repetição",
  },
  // Módulo 4 - For
  {
    id: 35,
    question: "A estrutura de repetição For contém por padrão:",
    options: [
      "a) Variável de inicialização; Condição; Incremento/decremento",
      "b) Variável de finalização; Condição; Incremento/decremento",
      "c) Variável de inicialização; Operador; Incremento/decremento",
      "d) Variável de inicialização; Condição; Operador",
      "e) Variável de finalização; Condição; Operador",
    ],
    correct: "a",
    module: "Módulo 4 - For",
  },
  {
    id: 36,
    question: "Na estrutura de repetição For a condição é testada:",
    options: [
      "a) Após executar uma vez as instruções dentro do laço",
      "b) Antes de executar qualquer instrução dentro do laço",
      "c) Depois de executar as instruções do laço",
      "d) Durante a execução das instruções do laço",
      "e) Apenas uma vez no final da primeira execução do laço",
    ],
    correct: "b",
    module: "Módulo 4 - For",
  },
  {
    id: 37,
    question:
      'A afirmação "A estrutura de repetição For deve ser usada quando o número exato de repetições não é conhecido" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 4 - For",
  },
  {
    id: 38,
    question:
      'A afirmação "Na Estrutura de Repetição For, ao invés de incremento, pode ser feito um decremento do valor da Variável de Inicialização" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - For",
  },
  {
    id: 39,
    question: "O comando que inicia uma variável de controle do laço na Estrutura de Repetição For é denominado:",
    options: [
      "a) Variável de finalização",
      "b) Variável de laço",
      "c) Variável de inicialização",
      "d) Variável de repetição",
      "e) Variável de conclusão",
    ],
    correct: "c",
    module: "Módulo 4 - For",
  },
  // Módulo 4 - While
  {
    id: 40,
    question:
      'A afirmação "A estrutura de repetição While deve ser usada quando o número exato de repetições não é conhecido" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - While",
  },
  {
    id: 41,
    question: 'A afirmação "Na estrutura de repetição While, a condição é validada antes de cada repetição do laço" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - While",
  },
  {
    id: 42,
    question: "É a estrutura de repetição mais simples?",
    options: ["a) For", "b) If", "c) Do/While", "d) Switch/Case", "e) While"],
    correct: "e",
    module: "Módulo 4 - While",
  },
  // Módulo 4 - Do/While
  {
    id: 43,
    question:
      'A afirmação "A principal diferença para a estrutura WHILE, é que na DO/WHILE a condição de validação é verificada após a execução do bloco de instruções do laço" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - Do/While",
  },
  {
    id: 44,
    question: "Na estrutura de repetição Do/While a condição é testada:",
    options: [
      "a) Após executar uma vez as instruções dentro do laço",
      "b) Antes de executar qualquer instrução dentro do laço",
      "c) Durante a execução das instruções do laço",
      "d) Apenas uma vez no final da primeira execução do laço",
    ],
    correct: "a",
    module: "Módulo 4 - Do/While",
  },
  {
    id: 45,
    question:
      'A afirmativa "Na estrutura de repetição Do/While é assegurada que as instruções dentro do laço serão executadas pelo menos duas vezes" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Módulo 4 - Do/While",
  },
  {
    id: 46,
    question:
      'A afirmação "Na Estrutura de Repetição Do/While, na primeira vez que o laço é executado, todas as instruções dentro deste serão executadas, independente da condição estabelecida" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Módulo 4 - Do/While",
  },
  // Quiz Final
  {
    id: 47,
    question: "O retorno de uma comparação realizada por Operadores Lógicos é um valor do tipo:",
    options: ["a) Literal", "b) Booleano", "c) Positivo", "d) Neutro", "e) Nulo"],
    correct: "b",
    module: "Quiz Final",
  },
  {
    id: 48,
    question:
      "A partir da análise do algoritmo abaixo, informe os valores que serão exibidos (Escreva): x=5, y=10, Escreva x, y, x=15, y=x, Escreva x, y",
    options: ["a) 5, 10, 5, 10", "b) 5, 10, 15, 10", "c) 15, 10, 15, 10", "d) 5, 10, 15, 15", "e) 15, 10, 15, 15"],
    correct: "d",
    module: "Quiz Final",
  },
  {
    id: 49,
    question: 'Dado que A=5 e B=10, análise as expressões: "A<10 E B > 15", "A = 5 E B > 5", "A = 5 OU B < 5"',
    options: [
      "a) Verdadeiro, Falso, Verdadeiro",
      "b) Falso, Verdadeiro, Falso",
      "c) Falso, Verdadeiro, Verdadeiro",
      "d) Verdadeiro, Verdadeiro, Falso",
      "e) Falso, Falso, Verdadeiro",
    ],
    correct: "c",
    module: "Quiz Final",
  },
  {
    id: 50,
    question: "O tipo de dado Numérico pode ser dividido em: inteiro, real e fracionário. Esta afirmação é:",
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "b",
    module: "Quiz Final",
  },
  {
    id: 51,
    question:
      'A afirmação "É uma boa prática incluir comentários nas linhas mais importantes do Algoritmo para facilitar sua leitura posteriormente por outros programadores ou pelo próprio programador" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Quiz Final",
  },
  {
    id: 52,
    question: "Os Operadores Aritméticos podem ser utilizados apenas com variáveis do tipo:",
    options: [
      "a) Numéricas",
      "b) Literais e Numéricas",
      "c) Numéricas e lógicas",
      "d) Literais e lógicas",
      "e) Numéricas, lógicas e literais",
    ],
    correct: "a",
    module: "Quiz Final",
  },
  {
    id: 53,
    question: "A partir da análise do algoritmo: a=50, b=20, c=A+B, a=10, Escreva a, b, c",
    options: ["a) 50, 20, 70", "b) 10, 20, 70", "c) 10, 20, 30", "d) 50, 20, 0", "e) 10, 20, 20"],
    correct: "b",
    module: "Quiz Final",
  },
  {
    id: 54,
    question: "Qual dos comandos abaixo pertence à Estrutura de Seleção Switch/Case e é de uso opcional:",
    options: ["a) Switch", "b) Case", "c) If", "d) While", "e) Default"],
    correct: "e",
    module: "Quiz Final",
  },
  {
    id: 55,
    question: "A única Estrutura de Repetição que não realiza a avaliação da condição (teste) antes de iniciar é:",
    options: ["a) Do/While", "b) While", "c) If/Else", "d) For", "e) Switch/Case"],
    correct: "a",
    module: "Quiz Final",
  },
  {
    id: 56,
    question:
      "A partir da análise do algoritmo: numero1=25, numero2=15, numero3=30, Se numero1 > numero2 Então Escreva numero1 Senão Escreva numero2",
    options: ["a) 25", "b) 15", "c) 25, 15, 30", "d) 15, 25", "e) 25, 15"],
    correct: "a",
    module: "Quiz Final",
  },
  {
    id: 57,
    question:
      'A afirmação "Na estrutura de repetição For, ao invés de incremento pode ser feito um decremento do valor da variável de inicialização" é:',
    options: ["a) Verdadeira", "b) Falsa"],
    correct: "a",
    module: "Quiz Final",
  },
  {
    id: 58,
    question:
      "Informe o que será exibido/impresso: numero=10, Faça Escreva numero, numero=numero+2 Enquanto (numero < 20)",
    options: [
      "a) Nenhum número será impresso",
      "b) Serão impressos os números 10, 12, 14, 16 e 18",
      "c) Será impresso apenas o número 10",
      "d) Serão impressos os números 12, 14, 16, 18 e 20",
      "e) Serão impressos os números 10, 12, 14, 16, 18 e 20",
    ],
    correct: "b",
    module: "Quiz Final",
  },
]

const getModuleColor = (module: string) => {
  const colors: { [key: string]: string } = {
    "Módulo 1 - Algoritmos": "bg-blue-100 text-blue-800",
    "Módulo 1 - Formas de Representação": "bg-blue-100 text-blue-800",
    "Módulo 1 - Tipos de Dados": "bg-blue-100 text-blue-800",
    "Módulo 2 - Constantes e Variáveis": "bg-purple-100 text-purple-800",
    "Módulo 2 - Entrada e Saída": "bg-purple-100 text-purple-800",
    "Módulo 2 - Operadores": "bg-purple-100 text-purple-800",
    "Módulo 3 - Estruturas de Seleção": "bg-green-100 text-green-800",
    "Módulo 3 - If/Else": "bg-green-100 text-green-800",
    "Módulo 3 - Switch/Case": "bg-green-100 text-green-800",
    "Módulo 4 - Estruturas de Repetição": "bg-orange-100 text-orange-800",
    "Módulo 4 - For": "bg-orange-100 text-orange-800",
    "Módulo 4 - While": "bg-orange-100 text-orange-800",
    "Módulo 4 - Do/While": "bg-orange-100 text-orange-800",
    "Quiz Final": "bg-pink-100 text-pink-800",
  }
  return colors[module] || "bg-gray-100 text-gray-800"
}

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({})
  const [showResults, setShowResults] = useState(false)

  const question = quizData[currentQuestion]

  const handleAnswerSelect = (option: string) => {
    const answerKey = option.charAt(0)
    setUserAnswers({
      ...userAnswers,
      [question.id]: answerKey,
    })
  }

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const calculateScore = () => {
    let correct = 0
    quizData.forEach((q) => {
      if (userAnswers[q.id] === q.correct) {
        correct++
      }
    })
    return correct
  }

  const isAnswered = userAnswers[question.id] !== undefined

  if (showResults) {
    const correct = calculateScore()
    const percentage = Math.round((correct / quizData.length) * 100)

    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-2">Resultado Final</h1>
              <p className="text-muted-foreground text-lg">Suas respostas foram avaliadas</p>
            </div>

            <Card className="mb-8 border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-5xl text-primary mb-2">{percentage}%</CardTitle>
                <CardDescription className="text-lg">
                  Você acertou <span className="font-bold text-foreground">{correct}</span> de{" "}
                  <span className="font-bold text-foreground">{quizData.length}</span> questões
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => (window.location.href = "/quiz")} size="lg">
                Refazer Quiz
              </Button>
              <Button onClick={() => (window.location.href = "/")} variant="outline" size="lg">
                Voltar para Home
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold">Exercícios de Lógica de Programação</h1>
              <span className="text-sm text-muted-foreground">
                Questão {currentQuestion + 1} de {quizData.length}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
              />
            </div>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getModuleColor(question.module)}`}>
                  {question.module}
                </span>
              </div>
              <CardTitle className="text-xl mt-4">{question.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {question.options.map((option) => {
                  const optionKey = option.charAt(0)
                  const isSelected = userAnswers[question.id] === optionKey
                  return (
                    <label
                      key={option}
                      className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-muted"
                      style={{
                        borderColor: isSelected ? "var(--color-primary)" : "var(--color-border)",
                        backgroundColor: isSelected ? "var(--color-primary)" : "transparent",
                        color: isSelected ? "var(--color-primary-foreground)" : "var(--color-foreground)",
                      }}
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={optionKey}
                        checked={isSelected}
                        onChange={() => handleAnswerSelect(option)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="ml-3">{option}</span>
                    </label>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between gap-4 mb-8">
            <Button onClick={handlePrevious} disabled={currentQuestion === 0} variant="outline">
              Anterior
            </Button>
            <div className="flex gap-2">
              {currentQuestion === quizData.length - 1 ? (
                <Button onClick={handleSubmit} disabled={Object.keys(userAnswers).length !== quizData.length} size="lg">
                  Finalizar Quiz ({Object.keys(userAnswers).length}/{quizData.length})
                </Button>
              ) : (
                <Button onClick={handleNext} disabled={!isAnswered}>
                  Próximo
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {quizData.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-full aspect-square flex items-center justify-center rounded-lg font-semibold transition-all ${
                  index === currentQuestion
                    ? "bg-primary text-primary-foreground"
                    : userAnswers[q.id]
                      ? "bg-green-100 text-green-800 hover:bg-green-200"
                      : "bg-muted hover:bg-muted/80"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
