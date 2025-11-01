import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TechStack } from "@/components/tech-stack"
import { Roadmap } from "@/components/roadmap"
import { Exercises } from "@/components/exercises"
import { Articles } from "@/components/articles"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TechStack />
      <Roadmap />
      <Exercises />
      <Articles />
      <CTA />
      <Footer />
    </main>
  )
}
