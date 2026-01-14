"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  ArrowRight,
  BookOpen,
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Lock,
  Eye,
  Trash2,
  FileText,
  User,
} from "lucide-react"

interface Scenario {
  id: string
  title: string
  description: string
  situation: string
  sqlBad: string
  sqlGood: string
  isGood: boolean
  explanation: string
  rgpdArticle: string
}

const rgpdPrinciples = [
  {
    icon: FileText,
    title: "Licéité & Transparence",
    description: "Les données doivent être collectées de manière légale et transparente",
    article: "Article 5.1.a",
  },
  {
    icon: Eye,
    title: "Limitation des finalités",
    description: "Les données ne peuvent être utilisées que pour les fins prévues",
    article: "Article 5.1.b",
  },
  {
    icon: Lock,
    title: "Minimisation des données",
    description: "Collecter uniquement les données strictement nécessaires",
    article: "Article 5.1.c",
  },
  {
    icon: CheckCircle2,
    title: "Exactitude",
    description: "Les données doivent être exactes et tenues à jour",
    article: "Article 5.1.d",
  },
  {
    icon: Clock,
    title: "Conservation limitée",
    description: "Ne pas conserver les données au-delà de la durée nécessaire",
    article: "Article 5.1.e",
  },
  {
    icon: Shield,
    title: "Intégrité & Confidentialité",
    description: "Assurer la sécurité des données personnelles",
    article: "Article 5.1.f",
  },
]

const userRights = [
  { icon: Eye, title: "Droit d'accès", description: "Consulter ses données personnelles" },
  { icon: FileText, title: "Droit de rectification", description: "Corriger des données inexactes" },
  { icon: Trash2, title: "Droit à l'effacement", description: "Demander la suppression des données" },
  { icon: Lock, title: "Droit à la portabilité", description: "Récupérer ses données dans un format standard" },
]

const scenarios: Scenario[] = [
  {
    id: "access",
    title: "Demande d'accès aux données",
    description: "Un client demande à consulter toutes les données personnelles que vous détenez sur lui.",
    situation:
      "Marie Dupont vous contacte pour exercer son droit d'accès. Elle veut savoir quelles données vous avez collectées.",
    sqlBad: `-- ❌ Mauvaise pratique
SELECT * FROM clients 
WHERE nom = 'Marie Dupont';
-- Retourne aussi des données non nécessaires`,
    sqlGood: `-- ✅ Bonne pratique RGPD
SELECT 
  nom, email, ville, date_inscription
FROM clients 
WHERE nom = 'Marie Dupont';
-- Retourne uniquement les données personnelles pertinentes`,
    isGood: true,
    explanation:
      "Le droit d'accès (Article 15) impose de fournir une copie des données personnelles, mais uniquement celles strictement nécessaires. Évitez d'exposer des données techniques internes.",
    rgpdArticle: "Article 15 - Droit d'accès",
  },
  {
    id: "delete",
    title: "Demande d'effacement",
    description: "Un ancien client demande la suppression de toutes ses données personnelles.",
    situation: "Jean Martin souhaite exercer son droit à l'oubli après avoir fermé son compte il y a 6 mois.",
    sqlBad: `-- ❌ Mauvaise pratique
DELETE FROM clients WHERE id = 2;
-- Supprime sans archivage ni vérification`,
    sqlGood: `-- ✅ Bonne pratique RGPD
-- 1. Vérifier les obligations légales de conservation
-- 2. Anonymiser plutôt que supprimer si nécessaire
UPDATE clients 
SET nom = 'ANONYMISE', 
    email = NULL, 
    ville = NULL
WHERE id = 2;

-- Ou si suppression complète autorisée :
DELETE FROM clients WHERE id = 2;
-- Avec trace dans le journal d'audit`,
    isGood: true,
    explanation:
      "Le droit à l'effacement (Article 17) n'est pas absolu. Certaines données doivent être conservées (factures, obligations légales). L'anonymisation est souvent préférable à la suppression.",
    rgpdArticle: "Article 17 - Droit à l'effacement",
  },
  {
    id: "breach",
    title: "Fuite de données",
    description: "Une requête SQL mal sécurisée expose des données personnelles.",
    situation: "Un développeur junior a créé une API qui expose accidentellement les emails de tous les clients.",
    sqlBad: `-- ❌ Faille de sécurité
SELECT * FROM clients;
-- Exposé via une API publique sans authentification
-- Risque : injection SQL, fuite massive`,
    sqlGood: `-- ✅ Bonne pratique
-- 1. Limiter les colonnes retournées
SELECT id, ville FROM clients;

-- 2. Utiliser des requêtes préparées
-- 3. Implémenter l'authentification
-- 4. Masquer les données sensibles
SELECT 
  id,
  CONCAT(SUBSTR(email, 1, 3), '***') AS email_masked
FROM clients;`,
    isGood: false,
    explanation:
      "Une violation de données doit être notifiée à la CNIL sous 72h (Article 33). La prévention passe par la minimisation des données exposées et la sécurisation des accès.",
    rgpdArticle: "Article 33 - Notification des violations",
  },
]

export function RGPDModule() {
  const [activeScenario, setActiveScenario] = useState(0)
  const [showSolution, setShowSolution] = useState(false)

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 6
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              30 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Réglementation & Protection des Données
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Comprenez le RGPD (Règlement Général sur la Protection des Données) et apprenez à manipuler les données
            personnelles de manière conforme et éthique.
          </p>
        </div>

        {/* RGPD Introduction */}
        <Card className="mb-8 border-shield border-chart-2/30 bg-chart-2/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                <Shield className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Le RGPD en bref</CardTitle>
                <CardDescription>Règlement (UE) 2016/679 - Applicable depuis mai 2018</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Le RGPD est le règlement européen qui encadre le traitement des données personnelles. Il s'applique à
              toute organisation qui traite des données de résidents européens, quel que soit son lieu d'établissement.
            </p>
            <Alert className="border-chart-3/30 bg-chart-3/5">
              <AlertTriangle className="h-4 w-4 text-chart-3" />
              <AlertTitle className="text-chart-3">Sanctions</AlertTitle>
              <AlertDescription>
                Les amendes peuvent atteindre 20 millions d'euros ou 4% du CA mondial annuel. La CNIL a déjà infligé des
                amendes significatives à des entreprises françaises.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Principles */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-foreground">Les 6 principes fondamentaux</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rgpdPrinciples.map((principle, i) => (
              <Card key={i} className="border-border bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                      <principle.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{principle.title}</h3>
                      <p className="text-sm text-muted-foreground">{principle.description}</p>
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {principle.article}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* User Rights */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-foreground">Droits des personnes</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {userRights.map((right, i) => (
              <div key={i} className="rounded-lg border border-border bg-secondary/30 p-4">
                <right.icon className="h-5 w-5 text-primary mb-2" />
                <h4 className="font-semibold text-foreground mb-1">{right.title}</h4>
                <p className="text-sm text-muted-foreground">{right.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scenarios */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">
              Scénarios pratiques : Bonne ou Mauvaise Pratique ?
            </h2>
            <div className="flex gap-2">
              {scenarios.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveScenario(index)
                    setShowSolution(false)
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    index === activeScenario
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-foreground hover:bg-secondary"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg text-foreground">{scenarios[activeScenario].title}</CardTitle>
              </div>
              <CardDescription>{scenarios[activeScenario].description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-secondary/30 p-4">
                <h4 className="font-semibold text-foreground mb-2">Situation</h4>
                <p className="text-muted-foreground">{scenarios[activeScenario].situation}</p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <h4 className="font-semibold text-foreground">Mauvaise pratique</h4>
                  </div>
                  <pre className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre-wrap">
                    {scenarios[activeScenario].sqlBad}
                  </pre>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-5 w-5 text-chart-5" />
                    <h4 className="font-semibold text-foreground">Bonne pratique RGPD</h4>
                  </div>
                  <pre className="rounded-lg border border-chart-5/30 bg-chart-5/5 p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre-wrap">
                    {scenarios[activeScenario].sqlGood}
                  </pre>
                </div>
              </div>

              {!showSolution ? (
                <Button onClick={() => setShowSolution(true)} className="w-full">
                  Voir l'explication
                </Button>
              ) : (
                <Alert className="border-primary/30 bg-primary/5">
                  <Shield className="h-4 w-4 text-primary" />
                  <AlertTitle className="text-primary">{scenarios[activeScenario].rgpdArticle}</AlertTitle>
                  <AlertDescription>{scenarios[activeScenario].explanation}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/modules/business">Section précédente</Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/modules/governance">
              Data Governance
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
