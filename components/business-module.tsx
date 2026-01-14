"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  ArrowRight,
  BookOpen,
  Clock,
  Briefcase,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Target,
} from "lucide-react"

interface BusinessCase {
  id: string
  title: string
  context: string
  scenario: string
  sqlQuery: string
  sqlResult: { columns: string[]; rows: (string | number)[][] }
  question: string
  options: { id: string; label: string; correct: boolean; explanation: string }[]
  insight: string
}

const businessCases: BusinessCase[] = [
  {
    id: "retention",
    title: "Fidélisation Client",
    context: "E-commerce",
    scenario:
      "Vous êtes responsable marketing d'une boutique en ligne. La direction vous demande d'analyser la fidélité des clients pour orienter les prochaines campagnes.",
    sqlQuery: `SELECT 
  clients.nom,
  COUNT(commandes.id) AS nb_commandes,
  SUM(commandes.montant_total) AS total_depense
FROM clients
LEFT JOIN commandes ON clients.id = commandes.client_id
GROUP BY clients.id
ORDER BY total_depense DESC;`,
    sqlResult: {
      columns: ["nom", "nb_commandes", "total_depense"],
      rows: [
        ["Marie Dupont", 2, 1699.97],
        ["Pierre Durand", 1, 1799.98],
        ["Jean Martin", 1, 899.0],
        ["Sophie Bernard", 1, 648.99],
        ["Claire Petit", 0, null],
      ],
    },
    question: "Quelle stratégie marketing recommanderiez-vous ?",
    options: [
      {
        id: "a",
        label: "Cibler les clients à forte valeur (Marie, Pierre) avec un programme VIP",
        correct: true,
        explanation:
          "Excellente décision ! Fidéliser les clients à haute valeur coûte moins cher que d'en acquérir de nouveaux. Un programme VIP renforce leur engagement.",
      },
      {
        id: "b",
        label: "Se concentrer uniquement sur l'acquisition de nouveaux clients",
        correct: false,
        explanation:
          "Attention : acquérir un nouveau client coûte 5 à 7 fois plus cher que de fidéliser un existant. Il faut équilibrer acquisition et rétention.",
      },
      {
        id: "c",
        label: "Réactiver Claire Petit qui n'a jamais commandé",
        correct: false,
        explanation:
          "Réactiver un client inactif est utile, mais ne doit pas être la priorité. Commencez par sécuriser vos meilleurs clients.",
      },
    ],
    insight:
      "La règle du 80/20 s'applique souvent : 20% des clients génèrent 80% du chiffre d'affaires. Identifiez et choyez vos meilleurs clients.",
  },
  {
    id: "inventory",
    title: "Gestion des Stocks",
    context: "E-commerce",
    scenario:
      "Le responsable logistique vous alerte sur les niveaux de stock. Vous devez analyser les ventes pour optimiser les approvisionnements.",
    sqlQuery: `SELECT 
  produits.nom,
  produits.stock,
  COALESCE(SUM(lignes_commande.quantite), 0) AS vendus,
  produits.prix
FROM produits
LEFT JOIN lignes_commande ON produits.id = lignes_commande.produit_id
GROUP BY produits.id
ORDER BY vendus DESC;`,
    sqlResult: {
      columns: ["nom", "stock", "vendus", "prix"],
      rows: [
        ["Laptop Pro 15", 25, 2, 1299.99],
        ["Tablette 10 pouces", 30, 2, 499.0],
        ["Écouteurs Sans Fil", 100, 2, 149.99],
        ["Montre Connectée", 45, 1, 249.99],
        ["Smartphone X12", 50, 1, 899.0],
      ],
    },
    question: "Quelle décision d'approvisionnement prenez-vous ?",
    options: [
      {
        id: "a",
        label: "Commander en urgence des Laptops Pro 15",
        correct: true,
        explanation:
          "Bonne analyse ! Les Laptops ont un bon ratio ventes/stock et génèrent le plus de revenus. Un réapprovisionnement est stratégique.",
      },
      {
        id: "b",
        label: "Réduire le stock d'écouteurs vu leur faible prix",
        correct: false,
        explanation:
          "Les écouteurs ont un bon taux de rotation malgré leur prix bas. Ils peuvent attirer des clients et générer des ventes additionnelles.",
      },
      {
        id: "c",
        label: "Augmenter massivement le stock de tous les produits",
        correct: false,
        explanation:
          "Sur-stocker augmente les coûts et les risques d'obsolescence. Une gestion fine par produit est préférable.",
      },
    ],
    insight:
      "Le calcul du taux de rotation (ventes / stock) est essentiel. Un produit cher qui tourne vite est plus rentable qu'un produit bon marché qui stagne.",
  },
  {
    id: "expansion",
    title: "Expansion Géographique",
    context: "E-commerce",
    scenario:
      "La direction envisage d'ouvrir un point de retrait dans une nouvelle ville. Vous devez analyser les données clients pour recommander la meilleure localisation.",
    sqlQuery: `SELECT 
  clients.ville,
  COUNT(DISTINCT clients.id) AS nb_clients,
  COUNT(commandes.id) AS nb_commandes,
  SUM(commandes.montant_total) AS ca_total
FROM clients
LEFT JOIN commandes ON clients.id = commandes.client_id
GROUP BY clients.ville
ORDER BY ca_total DESC;`,
    sqlResult: {
      columns: ["ville", "nb_clients", "nb_commandes", "ca_total"],
      rows: [
        ["Paris", 2, 4, 3749.94],
        ["Lyon", 1, 1, 899.0],
        ["Marseille", 1, 1, 648.99],
        ["Bordeaux", 1, 0, null],
      ],
    },
    question: "Où recommanderiez-vous d'ouvrir le point de retrait ?",
    options: [
      {
        id: "a",
        label: "Lyon - Bon CA et potentiel de croissance",
        correct: true,
        explanation:
          "Lyon montre un bon engagement avec un client actif. Un point de retrait pourrait attirer de nouveaux clients locaux et fidéliser.",
      },
      {
        id: "b",
        label: "Paris - Le plus gros CA actuel",
        correct: false,
        explanation:
          "Paris est déjà bien servie (2 clients, 4 commandes). L'investissement marginal serait moins rentable qu'une expansion territoriale.",
      },
      {
        id: "c",
        label: "Bordeaux - Marché inexploité",
        correct: false,
        explanation:
          "Un client sans commande n'est pas un indicateur fiable de demande. Le risque d'investissement sans données solides est élevé.",
      },
    ],
    insight:
      "L'expansion géographique doit équilibrer le potentiel de marché et les risques. Les données existantes guident, mais l'étude de marché locale reste essentielle.",
  },
]

export function BusinessModule() {
  const [currentCase, setCurrentCase] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)

  const activeCase = businessCases[currentCase]
  const selectedAnswer = activeCase.options.find((o) => o.id === selectedOption)

  const handleSubmit = () => {
    if (selectedOption) {
      setShowResult(true)
    }
  }

  const handleNextCase = () => {
    setCurrentCase((prev) => Math.min(prev + 1, businessCases.length - 1))
    setSelectedOption(null)
    setShowResult(false)
  }

  const handlePrevCase = () => {
    setCurrentCase((prev) => Math.max(prev - 1, 0))
    setSelectedOption(null)
    setShowResult(false)
  }

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 5
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              35 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">Business Strategy & Data</h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Découvrez comment les données et le SQL influencent les décisions stratégiques en entreprise. Analysez des
            cas réels et prenez des décisions basées sur les données.
          </p>
        </div>

        {/* Concept Introduction */}
        <Card className="mb-8 border-primary/30 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-xl text-foreground">Data-Driven Decision Making</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Les entreprises modernes prennent leurs décisions stratégiques en s'appuyant sur l'analyse des données.
              Cette approche, appelée <strong className="text-foreground">Data-Driven Decision Making</strong>, permet
              de :
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: TrendingUp,
                  title: "Réduire les risques",
                  desc: "Décisions basées sur des faits, pas des intuitions",
                },
                {
                  icon: Target,
                  title: "Optimiser les ressources",
                  desc: "Allouer les budgets là où l'impact est maximal",
                },
                {
                  icon: Lightbulb,
                  title: "Identifier les opportunités",
                  desc: "Détecter les tendances avant les concurrents",
                },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-border bg-background p-4">
                  <item.icon className="h-5 w-5 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Case Navigator */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Cas Business Interactifs</h2>
          <div className="flex gap-2">
            {businessCases.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentCase(index)
                  setSelectedOption(null)
                  setShowResult(false)
                }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  index === currentCase
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background text-foreground hover:bg-secondary"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Active Case */}
        <div className="space-y-6">
          {/* Case Context */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
                    <Briefcase className="h-5 w-5 text-chart-2" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-foreground">{activeCase.title}</CardTitle>
                    <CardDescription>Contexte : {activeCase.context}</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary">
                  Cas {currentCase + 1} / {businessCases.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{activeCase.scenario}</p>
            </CardContent>
          </Card>

          {/* SQL Analysis */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Requête SQL</CardTitle>
                <CardDescription>Analyse des données pour éclairer la décision</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="rounded-lg border border-border bg-secondary/50 p-4 font-mono text-sm text-foreground overflow-x-auto whitespace-pre-wrap">
                  {activeCase.sqlQuery}
                </pre>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Résultat</CardTitle>
                <CardDescription>Données extraites de la base</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary">
                      <tr>
                        {activeCase.sqlResult.columns.map((col, i) => (
                          <th key={i} className="whitespace-nowrap px-3 py-2 text-left font-semibold text-foreground">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {activeCase.sqlResult.rows.map((row, i) => (
                        <tr key={i}>
                          {row.map((cell, j) => (
                            <td key={j} className="whitespace-nowrap px-3 py-2 text-foreground">
                              {cell === null ? (
                                <span className="text-muted-foreground italic">NULL</span>
                              ) : (
                                String(cell)
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Decision Question */}
          <Card
            className={`border-2 ${showResult ? (selectedAnswer?.correct ? "border-chart-5" : "border-destructive") : "border-border"}`}
          >
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-chart-3" />
                <CardTitle className="text-lg text-foreground">Décision Stratégique</CardTitle>
              </div>
              <CardDescription className="text-base">{activeCase.question}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={selectedOption || ""} onValueChange={setSelectedOption} disabled={showResult}>
                {activeCase.options.map((option) => (
                  <div
                    key={option.id}
                    className={`flex items-start space-x-3 rounded-lg border p-4 transition-colors ${
                      showResult
                        ? option.correct
                          ? "border-chart-5 bg-chart-5/5"
                          : selectedOption === option.id
                            ? "border-destructive bg-destructive/5"
                            : "border-border"
                        : selectedOption === option.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                    <div className="space-y-1">
                      <Label htmlFor={option.id} className="text-foreground font-medium cursor-pointer">
                        {option.label}
                      </Label>
                      {showResult && (
                        <div className="flex items-start gap-2 pt-2">
                          {option.correct ? (
                            <CheckCircle2 className="h-4 w-4 text-chart-5 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                          )}
                          <p className="text-sm text-muted-foreground">{option.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </RadioGroup>

              {!showResult ? (
                <Button onClick={handleSubmit} disabled={!selectedOption} className="w-full">
                  Valider ma décision
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold text-foreground">Insight</h4>
                    </div>
                    <p className="text-muted-foreground">{activeCase.insight}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Button
            variant="outline"
            className="gap-2 bg-transparent"
            onClick={handlePrevCase}
            disabled={currentCase === 0}
          >
            Cas précédent
          </Button>
          {currentCase < businessCases.length - 1 ? (
            <Button className="gap-2" onClick={handleNextCase}>
              Cas suivant
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button asChild className="gap-2">
              <Link href="/modules/rgpd">
                Module suivant : RGPD
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
