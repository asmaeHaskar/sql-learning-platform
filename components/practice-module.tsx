"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SQLEditor } from "@/components/sql-editor"
import { exercises } from "@/lib/sql-engine"
import { ArrowRight, ArrowLeft, BookOpen, Clock, CheckCircle2, Trophy } from "lucide-react"

const categories = [
  { id: "SELECT", label: "SELECT", count: 2 },
  { id: "WHERE", label: "WHERE", count: 2 },
  { id: "ORDER BY", label: "ORDER BY", count: 1 },
  { id: "JOIN", label: "JOIN", count: 2 },
  { id: "GROUP BY", label: "GROUP BY", count: 2 },
]

export function PracticeModule() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set())

  const filteredExercises = selectedCategory ? exercises.filter((ex) => ex.category === selectedCategory) : exercises

  const currentExercise = filteredExercises[currentExerciseIndex]
  const progress = (completedExercises.size / exercises.length) * 100

  const handleSuccess = () => {
    if (currentExercise) {
      setCompletedExercises((prev) => new Set([...prev, currentExercise.id]))
    }
  }

  const goToNextExercise = () => {
    if (currentExerciseIndex < filteredExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
    }
  }

  const goToPreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1)
    }
  }

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 3
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              45 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">Modules Pratiques SQL</h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Progressez à travers des exercices pratiques avec des contextes métiers réels. Chaque exercice vous guide
            vers la maîtrise d'un concept SQL spécifique.
          </p>
        </div>

        {/* Progress */}
        <Card className="mb-8 border-border bg-card">
          <CardContent className="py-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Trophy className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">Votre progression</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {completedExercises.size} / {exercises.length} exercices complétés
              </span>
            </div>
            <Progress value={progress} className="h-3" />
          </CardContent>
        </Card>

        {/* Category filter */}
        <div className="mb-8">
          <h3 className="mb-4 font-semibold text-foreground">Filtrer par catégorie</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCategory(null)
                setCurrentExerciseIndex(0)
              }}
              className={selectedCategory === null ? "" : "bg-transparent"}
            >
              Tous ({exercises.length})
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedCategory(cat.id)
                  setCurrentExerciseIndex(0)
                }}
                className={selectedCategory === cat.id ? "" : "bg-transparent"}
              >
                {cat.label} ({exercises.filter((e) => e.category === cat.id).length})
              </Button>
            ))}
          </div>
        </div>

        {/* Exercise selector */}
        <div className="mb-8">
          <h3 className="mb-4 font-semibold text-foreground">
            Exercices {selectedCategory ? `- ${selectedCategory}` : ""}
          </h3>
          <div className="flex flex-wrap gap-2">
            {filteredExercises.map((ex, index) => (
              <button
                key={ex.id}
                onClick={() => setCurrentExerciseIndex(index)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                  index === currentExerciseIndex
                    ? "border-primary bg-primary text-primary-foreground"
                    : completedExercises.has(ex.id)
                      ? "border-chart-5/50 bg-chart-5/10 text-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                }`}
              >
                {completedExercises.has(ex.id) && <CheckCircle2 className="h-4 w-4 text-chart-5" />}
                <span>
                  {index + 1}. {ex.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Current exercise */}
        {currentExercise && (
          <div className="mb-8">
            <SQLEditor
              key={currentExercise.id}
              exercise={currentExercise}
              schema={currentExercise.schema}
              onSuccess={handleSuccess}
            />
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            className="gap-2 bg-transparent"
            onClick={goToPreviousExercise}
            disabled={currentExerciseIndex === 0}
          >
            <ArrowLeft className="h-4 w-4" />
            Exercice précédent
          </Button>
          {currentExerciseIndex < filteredExercises.length - 1 ? (
            <Button className="gap-2" onClick={goToNextExercise}>
              Exercice suivant
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button asChild className="gap-2">
              <Link href="/modules/dashboards">
                Module suivant : KPIs & Dashboards
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
