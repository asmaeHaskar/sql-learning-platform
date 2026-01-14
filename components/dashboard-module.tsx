"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowRight,
  BookOpen,
  Clock,
  TrendingUp,
  Users,
  ShoppingCart,
  Euro,
  BarChart3,
  PieChart,
  LineChartIcon,
} from "lucide-react"
import { KPICard } from "@/components/kpi-card"
import { InteractiveChart } from "@/components/interactive-chart"
import { SQLEditor } from "@/components/sql-editor"

// Sample KPI data
const kpiData = {
  revenue: {
    label: "Chiffre d'Affaires",
    value: "€96,278",
    change: "+12.5%",
    trend: "up",
    icon: Euro,
    sql: `SELECT SUM(montant_total) AS chiffre_affaires
FROM commandes
WHERE statut = 'livree';`,
  },
  customers: {
    label: "Clients Actifs",
    value: "5",
    change: "+2",
    trend: "up",
    icon: Users,
    sql: `SELECT COUNT(DISTINCT client_id) AS clients_actifs
FROM commandes
WHERE date_commande >= date('now', '-30 days');`,
  },
  orders: {
    label: "Commandes",
    value: "5",
    change: "+15%",
    trend: "up",
    icon: ShoppingCart,
    sql: `SELECT COUNT(*) AS total_commandes
FROM commandes;`,
  },
  avgOrder: {
    label: "Panier Moyen",
    value: "€809",
    change: "+5.2%",
    trend: "up",
    icon: TrendingUp,
    sql: `SELECT ROUND(AVG(montant_total), 2) AS panier_moyen
FROM commandes;`,
  },
}

// Chart data for demonstration
const revenueByMonth = [
  { name: "Jan", value: 12000 },
  { name: "Fév", value: 15000 },
  { name: "Mar", value: 18000 },
  { name: "Avr", value: 14000 },
  { name: "Mai", value: 22000 },
  { name: "Juin", value: 25000 },
]

const revenueByCategory = [
  { name: "Informatique", value: 45000, color: "var(--chart-1)" },
  { name: "Mobile", value: 28000, color: "var(--chart-2)" },
  { name: "Audio", value: 12000, color: "var(--chart-3)" },
  { name: "Accessoires", value: 11000, color: "var(--chart-4)" },
]

const ordersByStatus = [
  { name: "Livrées", value: 3, color: "var(--chart-5)" },
  { name: "En cours", value: 1, color: "var(--chart-3)" },
  { name: "En attente", value: 1, color: "var(--chart-2)" },
]

export function DashboardModule() {
  const [activeTab, setActiveTab] = useState("concepts")

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 4
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              40 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            KPIs & Dashboards - SQL Décisionnel
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Découvrez comment transformer vos requêtes SQL en indicateurs de performance (KPIs) et visualisations.
            Apprenez à créer des dashboards pour l'aide à la décision.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-secondary">
            <TabsTrigger value="concepts" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Concepts KPI</span>
              <span className="sm:hidden">KPIs</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard Interactif</span>
              <span className="sm:hidden">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="practice" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Pratique SQL</span>
              <span className="sm:hidden">Pratique</span>
            </TabsTrigger>
          </TabsList>

          {/* Concepts Tab */}
          <TabsContent value="concepts" className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Qu'est-ce qu'un KPI ?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Un <strong className="text-foreground">KPI (Key Performance Indicator)</strong> est un indicateur
                    clé de performance qui permet de mesurer l'atteinte d'objectifs business.
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Caractéristiques d'un bon KPI :</h4>
                    <ul className="space-y-2">
                      {[
                        "Mesurable : basé sur des données quantifiables",
                        "Actionnable : permet de prendre des décisions",
                        "Pertinent : aligné avec les objectifs business",
                        "Temporel : suivi dans le temps",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">SQL pour les KPIs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    SQL est l'outil idéal pour calculer des KPIs grâce à ses fonctions d'agrégation et de manipulation
                    de données.
                  </p>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Fonctions essentielles :</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { fn: "COUNT()", desc: "Compter" },
                        { fn: "SUM()", desc: "Totaliser" },
                        { fn: "AVG()", desc: "Moyenne" },
                        { fn: "MAX/MIN()", desc: "Extrêmes" },
                      ].map((item, i) => (
                        <div key={i} className="rounded-lg bg-secondary/50 p-2">
                          <code className="text-sm text-primary font-mono">{item.fn}</code>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* KPI Examples */}
            <div>
              <h3 className="mb-6 text-xl font-semibold text-foreground">Exemples de KPIs E-commerce</h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {Object.values(kpiData).map((kpi, i) => (
                  <Card key={i} className="border-border bg-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <kpi.icon className="h-5 w-5 text-primary" />
                        </div>
                        <Badge
                          variant="secondary"
                          className={
                            kpi.trend === "up" ? "bg-chart-5/10 text-chart-5" : "bg-destructive/10 text-destructive"
                          }
                        >
                          {kpi.change}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{kpi.label}</p>
                      <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                      <div className="mt-4">
                        <p className="text-xs text-muted-foreground mb-2">Requête SQL :</p>
                        <pre className="rounded bg-secondary/50 p-2 text-xs font-mono text-foreground overflow-x-auto">
                          {kpi.sql}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Dashboard E-commerce Interactif</CardTitle>
                <CardDescription>
                  Exemple de tableau de bord basé sur les données de notre base e-commerce. Chaque graphique est généré
                  à partir de requêtes SQL.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* KPI Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <KPICard label="Chiffre d'Affaires" value="€4,045" change="+12.5%" trend="up" icon={Euro} />
              <KPICard label="Clients Actifs" value="5" change="+2" trend="up" icon={Users} />
              <KPICard label="Commandes" value="5" change="+15%" trend="up" icon={ShoppingCart} />
              <KPICard label="Panier Moyen" value="€809" change="+5.2%" trend="up" icon={TrendingUp} />
            </div>

            {/* Charts Row */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <LineChartIcon className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg text-foreground">Évolution du CA</CardTitle>
                  </div>
                  <CardDescription>Chiffre d'affaires mensuel</CardDescription>
                </CardHeader>
                <CardContent>
                  <InteractiveChart type="bar" data={revenueByMonth} />
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg text-foreground">CA par Catégorie</CardTitle>
                  </div>
                  <CardDescription>Répartition du chiffre d'affaires</CardDescription>
                </CardHeader>
                <CardContent>
                  <InteractiveChart type="pie" data={revenueByCategory} />
                </CardContent>
              </Card>
            </div>

            {/* Status Chart */}
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg text-foreground">Statut des Commandes</CardTitle>
                </div>
                <CardDescription>Distribution par statut de livraison</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 lg:grid-cols-2">
                  <InteractiveChart type="bar" data={ordersByStatus} />
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground">Requête SQL correspondante :</h4>
                    <pre className="rounded-lg bg-secondary/50 p-4 text-sm font-mono text-foreground overflow-x-auto">
                      {`SELECT 
  statut,
  COUNT(*) AS nombre
FROM commandes
GROUP BY statut
ORDER BY nombre DESC;`}
                    </pre>
                    <p className="text-sm text-muted-foreground">
                      Cette requête utilise GROUP BY pour compter le nombre de commandes par statut, permettant de
                      visualiser la répartition.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Practice Tab */}
          <TabsContent value="practice" className="space-y-8">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Calculez vos propres KPIs</CardTitle>
                <CardDescription>
                  Utilisez l'éditeur SQL pour créer vos propres indicateurs de performance. Quelques idées de requêtes à
                  tester :
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      title: "Top 3 Clients",
                      query:
                        "SELECT clients.nom, SUM(montant_total) AS total\nFROM commandes\nJOIN clients ON client_id = clients.id\nGROUP BY client_id\nORDER BY total DESC\nLIMIT 3;",
                    },
                    {
                      title: "Produits les plus vendus",
                      query:
                        "SELECT produits.nom, SUM(quantite) AS qty\nFROM lignes_commande\nJOIN produits ON produit_id = produits.id\nGROUP BY produit_id\nORDER BY qty DESC;",
                    },
                    {
                      title: "CA par ville",
                      query:
                        "SELECT clients.ville, SUM(montant_total) AS ca\nFROM commandes\nJOIN clients ON client_id = clients.id\nGROUP BY ville;",
                    },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg border border-border bg-secondary/30 p-4">
                      <h4 className="mb-2 font-semibold text-foreground">{item.title}</h4>
                      <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{item.query}</pre>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <SQLEditor schema="ecommerce" />
          </TabsContent>
        </Tabs>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/modules/practice">Section précédente</Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/modules/business">
              Business Strategy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
