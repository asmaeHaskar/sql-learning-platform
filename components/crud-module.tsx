"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SQLEditor } from "@/components/sql-editor"
import { ArrowRight, BookOpen, Clock, Plus, Pencil, Trash2, Search } from "lucide-react"

const crudOperations = [
  {
    id: "create",
    name: "CREATE",
    title: "Créer des tables",
    icon: Plus,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    description: "Définir la structure des données avec CREATE TABLE",
    syntax: `CREATE TABLE nom_table (
  id INTEGER PRIMARY KEY,
  colonne1 TYPE CONTRAINTE,
  colonne2 TYPE,
  ...
);`,
    example: `CREATE TABLE employes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  departement VARCHAR(50),
  salaire DECIMAL(10,2)
);`,
    tips: [
      "PRIMARY KEY identifie chaque ligne de façon unique",
      "NOT NULL empêche les valeurs vides",
      "UNIQUE garantit l'unicité des valeurs",
      "AUTOINCREMENT génère automatiquement les IDs",
    ],
  },
  {
    id: "insert",
    name: "INSERT",
    title: "Insérer des données",
    icon: Plus,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description: "Ajouter de nouvelles lignes dans une table",
    syntax: `INSERT INTO nom_table (col1, col2, ...)
VALUES (val1, val2, ...);`,
    example: `INSERT INTO employes (nom, email, departement, salaire)
VALUES ('Marie Dupont', 'marie@email.fr', 'Marketing', 45000);

-- Insertion multiple
INSERT INTO employes (nom, email, departement) VALUES
('Jean Martin', 'jean@email.fr', 'IT'),
('Sophie Bernard', 'sophie@email.fr', 'RH');`,
    tips: [
      "L'ordre des colonnes doit correspondre aux valeurs",
      "Les colonnes avec valeur par défaut peuvent être omises",
      "Les chaînes doivent être entre guillemets simples",
    ],
  },
  {
    id: "select",
    name: "SELECT",
    title: "Lire les données",
    icon: Search,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Interroger et filtrer les données",
    syntax: `SELECT col1, col2 FROM table
WHERE condition
ORDER BY colonne;`,
    example: `-- Tous les employés
SELECT * FROM employes;

-- Filtrage avec WHERE
SELECT nom, salaire FROM employes
WHERE departement = 'IT'
ORDER BY salaire DESC;`,
    tips: [
      "* sélectionne toutes les colonnes",
      "WHERE filtre les résultats",
      "ORDER BY trie (ASC ou DESC)",
      "LIMIT restreint le nombre de résultats",
    ],
  },
  {
    id: "update",
    name: "UPDATE",
    title: "Modifier des données",
    icon: Pencil,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    description: "Mettre à jour des valeurs existantes",
    syntax: `UPDATE nom_table
SET col1 = nouvelle_valeur
WHERE condition;`,
    example: `-- Augmenter un salaire
UPDATE employes
SET salaire = salaire * 1.05
WHERE id = 1;

-- Modifier plusieurs colonnes
UPDATE employes
SET departement = 'Direction', salaire = 60000
WHERE nom = 'Marie Dupont';`,
    tips: [
      "TOUJOURS utiliser WHERE pour cibler les lignes",
      "Sans WHERE, TOUTES les lignes sont modifiées !",
      "Testez d'abord avec SELECT pour vérifier la condition",
    ],
  },
  {
    id: "delete",
    name: "DELETE",
    title: "Supprimer des données",
    icon: Trash2,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    description: "Supprimer des lignes d'une table",
    syntax: `DELETE FROM nom_table
WHERE condition;`,
    example: `-- Supprimer un employé
DELETE FROM employes
WHERE id = 5;

-- Supprimer selon un critère
DELETE FROM employes
WHERE departement = 'Temporaire';`,
    tips: [
      "ATTENTION : DELETE sans WHERE supprime TOUT !",
      "Irréversible sans système de backup",
      "Vérifiez toujours avec SELECT avant de supprimer",
      "Les contraintes de clé étrangère peuvent bloquer la suppression",
    ],
  },
]

export function CRUDModule() {
  const [activeTab, setActiveTab] = useState("create")

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 2
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              30 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            SQL Fondamental - Opérations CRUD
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Maîtrisez les quatre opérations fondamentales des bases de données : Create, Read, Update, Delete. Ces
            commandes forment la base de toute manipulation de données en SQL.
          </p>
        </div>

        {/* CRUD Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 h-auto p-1 bg-secondary">
            {crudOperations.map((op) => (
              <TabsTrigger
                key={op.id}
                value={op.id}
                className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-background"
              >
                <op.icon className={`h-4 w-4 ${op.color}`} />
                <span className="text-xs font-semibold">{op.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {crudOperations.map((op) => (
            <TabsContent key={op.id} value={op.id} className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Theory */}
                <Card className="border-border bg-card">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${op.bgColor}`}>
                        <op.icon className={`h-5 w-5 ${op.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground">{op.title}</CardTitle>
                        <CardDescription>{op.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Syntax */}
                    <div>
                      <h4 className="mb-2 font-semibold text-foreground">Syntaxe</h4>
                      <pre className="rounded-lg border border-border bg-secondary/50 p-4 font-mono text-sm text-foreground overflow-x-auto">
                        {op.syntax}
                      </pre>
                    </div>

                    {/* Example */}
                    <div>
                      <h4 className="mb-2 font-semibold text-foreground">Exemples</h4>
                      <pre className="rounded-lg border border-border bg-secondary/50 p-4 font-mono text-sm text-foreground overflow-x-auto whitespace-pre-wrap">
                        {op.example}
                      </pre>
                    </div>

                    {/* Tips */}
                    <div>
                      <h4 className="mb-2 font-semibold text-foreground">Points clés</h4>
                      <ul className="space-y-2">
                        {op.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <div className={`mt-1.5 h-1.5 w-1.5 rounded-full ${op.bgColor} shrink-0`} />
                            <span className="text-muted-foreground">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Practice */}
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">Pratiquez {op.name}</CardTitle>
                    <CardDescription>
                      Testez vos requêtes dans l'éditeur ci-dessous. La base de données est réinitialisée à chaque
                      session.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SQLEditor schema="ecommerce" showTables={false} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/modules/introduction">Section précédente</Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/modules/practice">
              Modules Pratiques
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
