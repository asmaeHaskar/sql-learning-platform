import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Zap, LineChart, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Exécution SQL réelle",
    description:
      "Exécutez vos requêtes SQL directement dans le navigateur avec un feedback instantané et des résultats en temps réel.",
  },
  {
    icon: Zap,
    title: "Apprentissage progressif",
    description: "Progressez étape par étape avec des exercices adaptés à votre niveau, du débutant au niveau avancé.",
  },
  {
    icon: LineChart,
    title: "Visualisation des données",
    description: "Transformez vos requêtes en graphiques et dashboards interactifs pour comprendre l'impact business.",
  },
  {
    icon: ShieldCheck,
    title: "Conformité & Gouvernance",
    description: "Apprenez les bonnes pratiques RGPD et la gouvernance des données pour une utilisation responsable.",
  },
]

export function FeaturesSection() {
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Une approche moderne de l'apprentissage
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            SQL Learning Lab combine théorie et pratique dans une plateforme interactive conçue pour l'apprentissage
            académique et professionnel.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Card key={i} className="border-border bg-card">
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
