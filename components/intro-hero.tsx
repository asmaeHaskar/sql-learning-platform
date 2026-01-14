import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Clock, BookOpen } from "lucide-react"

export function IntroHero() {
  return (
    <section className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 mb-6">
          <Badge variant="secondary" className="gap-1">
            <BookOpen className="h-3 w-3" />
            Section 1
          </Badge>
          <Badge variant="outline" className="gap-1 bg-transparent">
            <Clock className="h-3 w-3" />
            15 min
          </Badge>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-5xl text-balance">
          Introduction & Historique des Bases de Données
        </h1>
        <p className="mb-8 max-w-3xl text-lg text-muted-foreground text-pretty">
          Découvrez l'évolution fascinante des bases de données, depuis les premiers fichiers plats jusqu'aux
          technologies cloud modernes. Comprenez comment le SQL est devenu le langage universel de la donnée.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link href="/modules/crud">
              Module suivant
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="bg-transparent">
            <a href="#timeline">Voir la frise chronologique</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
