"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  BookOpen,
  Clock,
  Trophy,
  Target,
  CheckCircle2,
  Lightbulb,
  Star,
  Medal,
  ArrowRight,
  RotateCcw,
  Database,
} from "lucide-react"
import { SQLEditor } from "@/components/sql-editor"
import type { QueryResult } from "@/lib/sql-engine"

interface ChallengeTask {
  id: string
  title: string
  description: string
  objective: string
  hint: string
  points: number
  difficulty: "easy" | "medium" | "hard"
  validationFn: (result: QueryResult) => boolean
  initialQuery: string
}

const challengeTasks: ChallengeTask[] = [
  {
    id: "task1",
    title: "Analyse des ventes",
    description: "Le directeur commercial veut connaître le chiffre d'affaires total réalisé.",
    objective: "Calculez la somme de tous les montants de commandes livrées.",
    hint: "Utilisez SUM() sur montant_total avec un filtre WHERE sur le statut.",
    points: 10,
    difficulty: "easy",
    initialQuery: "-- Calculez le CA total des commandes livrées\nSELECT ",
    validationFn: (result) => {
      if (result.error || result.columns.length === 0) return false
      const value = result.values[0]?.[0]
      return typeof value === "number" && value > 0
    },
  },
  {
    id: "task2",
    title: "Top clients",
    description: "Identifiez les clients les plus précieux pour l'entreprise.",
    objective: "Affichez le nom des clients et leur total de commandes, triés par montant décroissant.",
    hint: "Utilisez JOIN entre clients et commandes, puis GROUP BY et ORDER BY.",
    points: 20,
    difficulty: "medium",
    initialQuery:
      "-- Top clients par CA\nSELECT clients.nom, SUM(commandes.montant_total) AS total\nFROM commandes\nJOIN clients ",
    validationFn: (result) => {
      if (result.error || result.columns.length < 2) return false
      return result.columns.includes("nom") && result.rowCount >= 1
    },
  },
  {
    id: "task3",
    title: "Produits populaires",
    description: "Le responsable stock veut connaître les produits les plus vendus.",
    objective: "Affichez les produits avec leur quantité totale vendue, triés du plus au moins vendu.",
    hint: "Joignez lignes_commande et produits, puis agrégez par produit.",
    points: 20,
    difficulty: "medium",
    initialQuery:
      "-- Produits les plus vendus\nSELECT produits.nom, SUM(lignes_commande.quantite) AS quantite_vendue\n",
    validationFn: (result) => {
      if (result.error || result.columns.length < 2) return false
      return result.columns.some((c) => c.toLowerCase().includes("quantite")) && result.rowCount >= 1
    },
  },
  {
    id: "task4",
    title: "Analyse géographique",
    description: "L'équipe marketing veut cibler les régions les plus rentables.",
    objective: "Calculez le CA par ville et le nombre de clients par ville.",
    hint: "Joignez clients et commandes, groupez par ville, utilisez COUNT et SUM.",
    points: 25,
    difficulty: "hard",
    initialQuery:
      "-- CA et nombre de clients par ville\nSELECT clients.ville, COUNT(DISTINCT clients.id) AS nb_clients, SUM(commandes.montant_total) AS ca\n",
    validationFn: (result) => {
      if (result.error || result.columns.length < 3) return false
      return result.columns.includes("ville") && result.rowCount >= 1
    },
  },
  {
    id: "task5",
    title: "Analyse complète",
    description: "Le CEO veut un rapport complet pour la réunion du conseil.",
    objective:
      "Créez une requête affichant : nom du client, ville, nombre de commandes, CA total, panier moyen. Triez par CA décroissant.",
    hint: "Combinez JOIN, GROUP BY, plusieurs fonctions d'agrégation (COUNT, SUM, AVG) et ORDER BY.",
    points: 25,
    difficulty: "hard",
    initialQuery:
      "-- Rapport complet pour le CEO\nSELECT \n  clients.nom,\n  clients.ville,\n  COUNT(commandes.id) AS nb_commandes,\n",
    validationFn: (result) => {
      if (result.error || result.columns.length < 4) return false
      const cols = result.columns.map((c) => c.toLowerCase())
      return cols.includes("nom") && cols.includes("ville") && result.rowCount >= 1
    },
  },
]

export function ChallengeModule() {
  const [currentTask, setCurrentTask] = useState(0)
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set())
  const [showHint, setShowHint] = useState(false)

  const totalPoints = challengeTasks.reduce((sum, task) => sum + task.points, 0)
  const earnedPoints = challengeTasks
    .filter((task) => completedTasks.has(task.id))
    .reduce((sum, task) => sum + task.points, 0)

  const progress = (completedTasks.size / challengeTasks.length) * 100

  const handleSuccess = () => {
    const task = challengeTasks[currentTask]
    if (task && !completedTasks.has(task.id)) {
      setCompletedTasks((prev) => new Set([...prev, task.id]))
    }
  }

  const goToNextTask = () => {
    if (currentTask < challengeTasks.length - 1) {
      setCurrentTask(currentTask + 1)
      setShowHint(false)
    }
  }

  const activeTask = challengeTasks[currentTask]
  const isTaskCompleted = completedTasks.has(activeTask.id)
  const allCompleted = completedTasks.size === challengeTasks.length

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 8
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              60 min
            </Badge>
            <Badge className="gap-1 bg-primary text-primary-foreground">
              <Trophy className="h-3 w-3" />
              Challenge Final
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">Challenge Final</h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Mettez en pratique toutes vos compétences SQL acquises au cours de cette formation. Résolvez les 5 défis
            pour obtenir votre score final.
          </p>
        </div>

        {/* Score Card */}
        <Card className="mb-8 border-primary/30 bg-primary/5">
          <CardContent className="py-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Target className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">Progression</span>
                </div>
                <Progress value={progress} className="h-3 mb-2" />
                <span className="text-sm text-muted-foreground">
                  {completedTasks.size} / {challengeTasks.length} défis complétés
                </span>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="h-5 w-5 text-chart-3" />
                  <span className="font-semibold text-foreground">Points</span>
                </div>
                <div className="text-3xl font-bold text-foreground">
                  {earnedPoints} / {totalPoints}
                </div>
                <span className="text-sm text-muted-foreground">points obtenus</span>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Medal className="h-5 w-5 text-chart-3" />
                  <span className="font-semibold text-foreground">Niveau</span>
                </div>
                <div className="text-xl font-bold text-foreground">
                  {earnedPoints >= 80
                    ? "Expert SQL"
                    : earnedPoints >= 50
                      ? "Confirmé"
                      : earnedPoints >= 20
                        ? "Intermédiaire"
                        : "Débutant"}
                </div>
                <span className="text-sm text-muted-foreground">
                  {earnedPoints >= 80 ? "Félicitations !" : "Continuez !"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* All completed banner */}
        {allCompleted && (
          <Alert className="mb-8 border-chart-5/30 bg-chart-5/5">
            <Trophy className="h-5 w-5 text-chart-5" />
            <AlertTitle className="text-chart-5 text-lg">Challenge Complété !</AlertTitle>
            <AlertDescription>
              Félicitations ! Vous avez terminé le challenge final avec {earnedPoints} points. Vous maîtrisez maintenant
              les fondamentaux du SQL et êtes prêt à appliquer ces compétences dans un contexte professionnel.
            </AlertDescription>
          </Alert>
        )}

        {/* Task Selector */}
        <div className="mb-6">
          <h2 className="mb-4 font-semibold text-foreground">Défis</h2>
          <div className="flex flex-wrap gap-2">
            {challengeTasks.map((task, index) => {
              const isCompleted = completedTasks.has(task.id)
              return (
                <button
                  key={task.id}
                  onClick={() => {
                    setCurrentTask(index)
                    setShowHint(false)
                  }}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    index === currentTask
                      ? "border-primary bg-primary text-primary-foreground"
                      : isCompleted
                        ? "border-chart-5/50 bg-chart-5/10 text-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-chart-5" />
                  ) : (
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                        index === currentTask ? "bg-primary-foreground/20" : "bg-secondary"
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                  <span className="hidden sm:inline">{task.title}</span>
                  <Badge
                    variant="secondary"
                    className={`text-xs ${
                      task.difficulty === "easy"
                        ? "bg-chart-5/10 text-chart-5"
                        : task.difficulty === "medium"
                          ? "bg-chart-3/10 text-chart-3"
                          : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {task.points} pts
                  </Badge>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Task */}
        <Card className={`mb-6 border-2 ${isTaskCompleted ? "border-chart-5 bg-chart-5/5" : "border-border"}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${isTaskCompleted ? "bg-chart-5/10" : "bg-primary/10"}`}
                >
                  {isTaskCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-chart-5" />
                  ) : (
                    <Database className="h-5 w-5 text-primary" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-lg text-foreground">
                    Défi {currentTask + 1}: {activeTask.title}
                  </CardTitle>
                  <CardDescription>{activeTask.description}</CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={
                    activeTask.difficulty === "easy"
                      ? "bg-chart-5/10 text-chart-5"
                      : activeTask.difficulty === "medium"
                        ? "bg-chart-3/10 text-chart-3"
                        : "bg-destructive/10 text-destructive"
                  }
                >
                  {activeTask.difficulty === "easy"
                    ? "Facile"
                    : activeTask.difficulty === "medium"
                      ? "Moyen"
                      : "Difficile"}
                </Badge>
                <Badge variant="outline" className="bg-transparent">
                  {activeTask.points} points
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-secondary/50 p-4">
              <h4 className="font-semibold text-foreground mb-2">Objectif</h4>
              <p className="text-muted-foreground">{activeTask.objective}</p>
            </div>

            {!showHint && !isTaskCompleted && (
              <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={() => setShowHint(true)}>
                <Lightbulb className="h-4 w-4" />
                Afficher un indice
              </Button>
            )}

            {showHint && !isTaskCompleted && (
              <Alert className="border-chart-3/30 bg-chart-3/5">
                <Lightbulb className="h-4 w-4 text-chart-3" />
                <AlertTitle className="text-chart-3">Indice</AlertTitle>
                <AlertDescription>{activeTask.hint}</AlertDescription>
              </Alert>
            )}

            {isTaskCompleted && (
              <Alert className="border-chart-5/30 bg-chart-5/5">
                <CheckCircle2 className="h-4 w-4 text-chart-5" />
                <AlertTitle className="text-chart-5">Défi réussi ! +{activeTask.points} points</AlertTitle>
                <AlertDescription>
                  Excellent travail ! Passez au défi suivant pour continuer à accumuler des points.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* SQL Editor */}
        <div className="mb-8">
          <SQLEditor
            key={activeTask.id}
            schema="ecommerce"
            exercise={{
              id: activeTask.id,
              title: activeTask.title,
              description: activeTask.description,
              context: "Challenge Final",
              objective: activeTask.objective,
              hint: activeTask.hint,
              initialQuery: activeTask.initialQuery,
              difficulty: activeTask.difficulty,
              category: "Challenge",
              schema: "ecommerce",
              validationFn: activeTask.validationFn,
            }}
            onSuccess={handleSuccess}
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/modules/governance">Section précédente</Link>
          </Button>
          {currentTask < challengeTasks.length - 1 ? (
            <Button className="gap-2" onClick={goToNextTask}>
              Défi suivant
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : allCompleted ? (
            <Button asChild className="gap-2">
              <Link href="/">
                <Trophy className="h-4 w-4" />
                Terminer le parcours
              </Link>
            </Button>
          ) : (
            <Button
              variant="outline"
              className="gap-2 bg-transparent"
              onClick={() => {
                setCurrentTask(0)
                setShowHint(false)
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Recommencer
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
