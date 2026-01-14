import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, ArrowRight, Lightbulb, Target } from "lucide-react"

export function IntroContent() {
  return (
    <section className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Why SQL? */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-xl text-foreground">Pourquoi apprendre le SQL ?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Le SQL (Structured Query Language) est le langage standard pour interagir avec les bases de données
                relationnelles. Créé il y a plus de 50 ans, il reste incontournable dans le monde de la donnée.
              </p>
              <ul className="space-y-3">
                {[
                  "Langage universel utilisé par 90% des entreprises",
                  "Compétence essentielle pour les data analysts",
                  "Fondation de la Business Intelligence",
                  "Accès direct aux données sans intermédiaire",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* What you'll learn */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
                <Lightbulb className="h-5 w-5 text-chart-2" />
              </div>
              <CardTitle className="text-xl text-foreground">Ce que vous allez apprendre</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Cette plateforme vous guide pas à pas dans l'apprentissage du SQL, de la théorie à la pratique, jusqu'à
                la prise de décision business.
              </p>
              <ul className="space-y-3">
                {[
                  "Création et manipulation de bases de données",
                  "Requêtes SELECT, JOIN, GROUP BY avancées",
                  "Calcul de KPIs et création de dashboards",
                  "Gouvernance, sécurité et conformité RGPD",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-chart-2" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Key Concepts */}
        <div className="mt-12">
          <h3 className="mb-6 text-xl font-bold text-foreground">Concepts clés à retenir</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-secondary/30 p-6">
              <h4 className="mb-2 font-semibold text-foreground">Modèle Relationnel</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Les données sont organisées en tables (relations) avec des lignes (tuples) et des colonnes (attributs).
                Les tables sont liées par des clés.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-6">
              <h4 className="mb-2 font-semibold text-foreground">ACID</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Atomicité, Cohérence, Isolation, Durabilité. Ces propriétés garantissent l'intégrité des transactions
                dans une base de données.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-6">
              <h4 className="mb-2 font-semibold text-foreground">SQL vs NoSQL</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                SQL pour les données structurées et relationnelles, NoSQL pour les données flexibles et le Big Data.
                Complémentaires, pas opposés.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
          <h3 className="mb-3 text-xl font-bold text-foreground">Prêt à commencer ?</h3>
          <p className="mb-6 text-muted-foreground">
            Passez au module suivant pour apprendre les fondamentaux du SQL et exécuter vos premières requêtes.
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/modules/crud">
              SQL Fondamental (CRUD)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
