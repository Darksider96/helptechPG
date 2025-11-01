import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-foreground text-foreground-900 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold">
                H
              </div>
              <span className="font-bold text-lg">HelpTechPG</span>
            </div>
            <p className="text-sm text-foreground-700">
              Plataforma educacional sem fins lucrativos para aprender programação.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-foreground-700">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Exercícios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Artigos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Roadmap
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Comunidade
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-foreground-700">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Documentação
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Suporte
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-foreground-700">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Sobre
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-foreground-800 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-foreground-700">© 2025 HelpTechPG. Todos os direitos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-foreground-700 hover:text-accent transition-colors">
              Twitter
            </a>
            <a href="#" className="text-sm text-foreground-700 hover:text-accent transition-colors">
              Discord
            </a>
            <a href="#" className="text-sm text-foreground-700 hover:text-accent transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
