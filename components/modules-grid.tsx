import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Database, BarChart3, Briefcase, Shield, Settings, Trophy, ArrowRight } from "lucide-react"

const modules = [
  {
    section: 1,
    title: "Introduction & Historique",
    description: "Comprendre l'évolution des bases de données et la naissance du SQL",
    href: "/modules/introduction",
    icon: Clock,
    features: ["Frise chronologique interactive", "Fichiers plats → Big Data", "Contenu visuel"],
    badge: "Fondamentaux",
  },
  {
    section: 2,
    title: "SQL Fondamental",
    description: "Maîtriser les opérations CRUD et la structure des bases de données",
    href: "/modules/crud",
    icon: Database,
    features: ["CREATE, INSERT, UPDATE, DELETE", "Contraintes & clés", "Éditeur interactif"],
    badge: "Pratique",
  },
  {
    section: 3,
    title: "Modules Pratiques",
    description: "Apprendre SQL par la pratique et les scénarios réels",
    href: "/modules/practice",
    icon: Database,
    features: ["SELECT, JOIN, GROUP BY", "Contextes métiers", "Validation automatique"],
    badge: "Pratique",
  },
  {
    section: 4,
    title: "KPIs & Dashboards",
    description: "Comprendre comment SQL est utilisé pour l'analyse de performance",
    href: "/modules/dashboards",
    icon: BarChart3,
    features: ["Calcul d'indicateurs", "Graphiques interactifs", "Mini dashboards"],
    badge: "Analyse",
  },
  {
    section: 5,
    title: "Business Strategy",
    description: "Relier les données et le SQL à la prise de décision stratégique",
    href: "/modules/business",
    icon: Briefcase,
    features: ["Cas business réels", "Analyse décisionnelle", "Impact stratégique"],
    badge: "Stratégie",
  },
  {
    section: 6,
    title: "Réglementation (RGPD)",
    description: "Sensibiliser aux enjeux légaux et éthiques liés aux données",
    href: "/modules/rgpd",
    icon: Shield,
    features: ["Données personnelles", "RGPD simplifié", "Bonnes pratiques"],
    badge: "Conformité",
  },
  {
    section: 7,
    title: "Data Governance",
    description: "Introduire les principes de gouvernance des données",
    href: "/modules/governance",
    icon: Settings,
    features: ["Qualité & sécurité", "Accès & rôles", "Audit & traçabilité"],
    badge: "Gouvernance",
  },
  {
    section: 8,
    title: "Challenge Final",
    description: "Valider l'ensemble des compétences acquises",
    href: "/modules/challenge",
    icon: Trophy,
    features: ["Cas réel complet", "Multi-tables", "Validation globale"],
    badge: "Évaluation",
  },
]

export function ModulesGrid() {
  return (
    <section className="border-t border-border bg-secondary/30 px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Parcours d'apprentissage complet
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            8 modules progressifs pour maîtriser le SQL, de la théorie à la pratique, jusqu'à la gouvernance des
            données.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {modules.map((module) => (
            <Link key={module.href} href={module.href} className="group">
              <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <CardHeader className="pb-3">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <module.icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {module.badge}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">
                      {module.section}
                    </span>
                    <CardTitle className="text-lg text-foreground">{module.title}</CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground">{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-4 space-y-1.5">
                    {module.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1 w-1 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Explorer le module
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
