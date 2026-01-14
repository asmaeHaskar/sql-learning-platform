"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Database, Globe, Cloud, Cpu } from "lucide-react"

const timelineEvents = [
  {
    era: "1960s",
    title: "Fichiers Plats",
    period: "1960 - 1970",
    icon: FileText,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    borderColor: "border-chart-3/30",
    description:
      "Les données sont stockées dans des fichiers texte simples, sans structure définie. Chaque application gère ses propres fichiers.",
    characteristics: ["Stockage séquentiel", "Pas de relations", "Duplication des données", "Accès difficile"],
    technologies: ["COBOL", "Fichiers ISAM", "Bandes magnétiques"],
    limitations:
      "Redondance massive, incohérence des données, pas de partage entre applications, maintenance complexe.",
  },
  {
    era: "1970s",
    title: "Bases Relationnelles & SQL",
    period: "1970 - 1990",
    icon: Database,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    description:
      "Edgar F. Codd invente le modèle relationnel. IBM crée SQL (Structured Query Language) qui devient le standard.",
    characteristics: ["Tables et relations", "Langage SQL standardisé", "Intégrité des données", "Transactions ACID"],
    technologies: ["Oracle", "IBM DB2", "MySQL", "PostgreSQL"],
    limitations:
      "Évolution majeure qui révolutionne la gestion des données. Le SQL devient le langage universel des bases de données.",
  },
  {
    era: "2000s",
    title: "Web & Internet",
    period: "1995 - 2010",
    icon: Globe,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    borderColor: "border-chart-2/30",
    description:
      "L'explosion du web nécessite des bases de données capables de gérer des millions d'utilisateurs simultanés.",
    characteristics: ["Haute disponibilité", "Réplication des données", "Optimisation web", "Bases distribuées"],
    technologies: ["MySQL + PHP", "PostgreSQL", "SQL Server", "Data Warehouses"],
    limitations:
      "Les architectures client-serveur évoluent vers des modèles distribués pour supporter la charge du web.",
  },
  {
    era: "2010s",
    title: "NoSQL & Big Data",
    period: "2010 - 2020",
    icon: Cpu,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    borderColor: "border-chart-4/30",
    description:
      "Face aux limites du relationnel pour le Big Data, de nouveaux paradigmes émergent : document, clé-valeur, graphe.",
    characteristics: ["Scalabilité horizontale", "Schémas flexibles", "Données non structurées", "Haute performance"],
    technologies: ["MongoDB", "Cassandra", "Redis", "Neo4j", "Hadoop"],
    limitations: "Le NoSQL complète le SQL mais ne le remplace pas. Chaque outil a son cas d'usage optimal.",
  },
  {
    era: "2020s",
    title: "Cloud & Data Platform",
    period: "2020 - Aujourd'hui",
    icon: Cloud,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    borderColor: "border-chart-5/30",
    description:
      "Les bases de données migrent vers le cloud. L'IA et le machine learning s'intègrent nativement aux plateformes data.",
    characteristics: ["Serverless", "Multi-cloud", "IA intégrée", "Temps réel"],
    technologies: ["AWS Aurora", "Google BigQuery", "Snowflake", "Supabase", "PlanetScale"],
    limitations:
      "SQL reste central mais s'enrichit de nouvelles capacités : vector search, streaming, analytics temps réel.",
  },
]

export function IntroTimeline() {
  const [activeEra, setActiveEra] = useState(1)

  return (
    <section id="timeline" className="border-t border-border bg-secondary/30 px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground lg:text-3xl text-balance">
            L'évolution des Bases de Données
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Cliquez sur chaque époque pour découvrir les innovations, les technologies et les changements de paradigme.
          </p>
        </div>

        {/* Timeline Navigation */}
        <div className="relative mb-12">
          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 bg-border rounded-full" />
          <div
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(activeEra / (timelineEvents.length - 1)) * 100}%` }}
          />

          {/* Timeline points */}
          <div className="relative flex justify-between">
            {timelineEvents.map((event, index) => (
              <button
                key={event.era}
                onClick={() => setActiveEra(index)}
                className={`group flex flex-col items-center transition-all duration-300 ${
                  index <= activeEra ? "scale-100" : "scale-95 opacity-70"
                }`}
              >
                <div
                  className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    index === activeEra
                      ? `${event.bgColor} ${event.borderColor} ${event.color}`
                      : index < activeEra
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  <event.icon className="h-5 w-5" />
                </div>
                <span
                  className={`text-sm font-semibold transition-colors ${index === activeEra ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {event.era}
                </span>
                <span className="mt-1 hidden text-xs text-muted-foreground lg:block">{event.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Era Details */}
        <Card
          className={`border-2 transition-all duration-500 ${timelineEvents[activeEra].borderColor} ${timelineEvents[activeEra].bgColor}`}
        >
          <CardHeader>
            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl ${timelineEvents[activeEra].bgColor}`}
              >
                {(() => {
                  const IconComponent = timelineEvents[activeEra].icon
                  return <IconComponent className={`h-7 w-7 ${timelineEvents[activeEra].color}`} />
                })()}
              </div>
              <div>
                <CardTitle className="text-2xl text-foreground">{timelineEvents[activeEra].title}</CardTitle>
                <CardDescription className="text-base">{timelineEvents[activeEra].period}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">{timelineEvents[activeEra].description}</p>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Characteristics */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Caractéristiques</h4>
                <div className="flex flex-wrap gap-2">
                  {timelineEvents[activeEra].characteristics.map((char, i) => (
                    <Badge key={i} variant="secondary" className="bg-background/50">
                      {char}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Technologies clés</h4>
                <div className="flex flex-wrap gap-2">
                  {timelineEvents[activeEra].technologies.map((tech, i) => (
                    <Badge key={i} variant="outline" className="bg-transparent border-foreground/20">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Impact */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Impact & Évolution</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{timelineEvents[activeEra].limitations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setActiveEra(Math.max(0, activeEra - 1))}
            disabled={activeEra === 0}
            className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Époque précédente
          </button>
          <button
            onClick={() => setActiveEra(Math.min(timelineEvents.length - 1, activeEra + 1))}
            disabled={activeEra === timelineEvents.length - 1}
            className="rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Époque suivante
          </button>
        </div>
      </div>
    </section>
  )
}
