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
  Settings,
  Shield,
  Users,
  Key,
  FileSearch,
  CheckCircle2,
  Database,
  Lock,
  AlertTriangle,
} from "lucide-react"

const governancePillars = [
  {
    icon: CheckCircle2,
    title: "Qualité des données",
    description: "Assurer l'exactitude, la complétude et la cohérence des données",
    practices: [
      "Validation des données à l'entrée",
      "Détection des doublons",
      "Contrôle de cohérence",
      "Mise à jour régulière",
    ],
    sql: `-- Vérifier la qualité des données
SELECT 
  COUNT(*) AS total,
  COUNT(email) AS avec_email,
  COUNT(DISTINCT email) AS emails_uniques
FROM clients;

-- Détecter les doublons
SELECT email, COUNT(*) AS occurrences
FROM clients
GROUP BY email
HAVING COUNT(*) > 1;`,
  },
  {
    icon: Shield,
    title: "Sécurité des données",
    description: "Protéger les données contre les accès non autorisés et les pertes",
    practices: [
      "Chiffrement des données sensibles",
      "Contrôle d'accès par rôles",
      "Sauvegarde régulière",
      "Audit des accès",
    ],
    sql: `-- Vérifier les accès récents
SELECT 
  user_name,
  action_type,
  table_name,
  timestamp
FROM audit_log
WHERE timestamp > date('now', '-7 days')
ORDER BY timestamp DESC;

-- Masquer les données sensibles
SELECT 
  id,
  SUBSTR(email, 1, 3) || '***' AS email_masked
FROM clients;`,
  },
  {
    icon: Users,
    title: "Gestion des accès",
    description: "Contrôler qui peut voir et modifier quelles données",
    practices: [
      "Principe du moindre privilège",
      "Séparation des rôles",
      "Révision périodique des droits",
      "Traçabilité",
    ],
    sql: `-- Créer des rôles avec permissions limitées
-- (Syntaxe MySQL/PostgreSQL)

-- Rôle lecture seule
GRANT SELECT ON database.* TO 'analyst'@'localhost';

-- Rôle avec droits limités
GRANT SELECT, INSERT ON clients TO 'support'@'localhost';

-- Révoquer des droits
REVOKE DELETE ON clients FROM 'support'@'localhost';`,
  },
  {
    icon: FileSearch,
    title: "Traçabilité & Audit",
    description: "Enregistrer toutes les opérations sur les données",
    practices: [
      "Journal des modifications",
      "Horodatage des actions",
      "Conservation des historiques",
      "Rapports d'audit",
    ],
    sql: `-- Table d'audit des modifications
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  table_name VARCHAR(50),
  record_id INTEGER,
  action VARCHAR(10),
  old_values TEXT,
  new_values TEXT,
  user_name VARCHAR(50),
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Requête d'audit
SELECT * FROM audit_log
WHERE table_name = 'clients'
ORDER BY timestamp DESC
LIMIT 20;`,
  },
]

const dataLifecycle = [
  { phase: "Création", description: "Définition des règles de collecte et validation", icon: Database },
  { phase: "Stockage", description: "Organisation et protection des données", icon: Lock },
  { phase: "Utilisation", description: "Accès contrôlé et traitement conforme", icon: Users },
  { phase: "Partage", description: "Échange sécurisé avec des tiers autorisés", icon: Key },
  { phase: "Archivage", description: "Conservation selon les obligations légales", icon: FileSearch },
  { phase: "Suppression", description: "Effacement sécurisé en fin de cycle", icon: AlertTriangle },
]

export function GovernanceModule() {
  const [activeTab, setActiveTab] = useState("pillars")

  return (
    <div className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="h-3 w-3" />
              Section 7
            </Badge>
            <Badge variant="outline" className="gap-1 bg-transparent">
              <Clock className="h-3 w-3" />
              35 min
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl text-balance">Data Governance</h1>
          <p className="max-w-3xl text-lg text-muted-foreground text-pretty">
            Découvrez les principes de gouvernance des données : qualité, sécurité, accès et traçabilité. Apprenez
            comment SQL s'intègre dans une stratégie de gouvernance efficace.
          </p>
        </div>

        {/* Introduction */}
        <Card className="mb-8 border-primary/30 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Settings className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Qu'est-ce que la Data Governance ?</CardTitle>
                <CardDescription>Cadre de gestion et de contrôle des données d'entreprise</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              La gouvernance des données est l'ensemble des processus, rôles, politiques et technologies qui assurent
              que les données d'une organisation sont gérées comme un actif stratégique. Elle répond aux questions :
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { q: "Qui est responsable ?", a: "Data Owner, Data Steward" },
                { q: "Quelles règles appliquer ?", a: "Politiques, standards, procédures" },
                { q: "Comment garantir la conformité ?", a: "Audits, contrôles, formations" },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-border bg-background p-4">
                  <h4 className="font-semibold text-foreground mb-1">{item.q}</h4>
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-secondary">
            <TabsTrigger value="pillars" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Piliers</span>
            </TabsTrigger>
            <TabsTrigger value="lifecycle" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Cycle de vie</span>
            </TabsTrigger>
            <TabsTrigger value="roles" className="flex items-center gap-2 py-3 data-[state=active]:bg-background">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Rôles SQL</span>
            </TabsTrigger>
          </TabsList>

          {/* Pillars Tab */}
          <TabsContent value="pillars" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Les 4 piliers de la Data Governance</h2>
            {governancePillars.map((pillar, i) => (
              <Card key={i} className="border-border bg-card">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <pillar.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-foreground">{pillar.title}</CardTitle>
                      <CardDescription>{pillar.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Bonnes pratiques</h4>
                      <ul className="space-y-2">
                        {pillar.practices.map((practice, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-chart-5 shrink-0" />
                            <span className="text-muted-foreground">{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Exemple SQL</h4>
                      <pre className="rounded-lg border border-border bg-secondary/50 p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre-wrap">
                        {pillar.sql}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Lifecycle Tab */}
          <TabsContent value="lifecycle" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Cycle de vie des données</h2>
            <p className="text-muted-foreground mb-6">
              Chaque donnée traverse plusieurs phases au cours de son existence. La gouvernance définit les règles
              applicables à chaque étape.
            </p>

            <div className="relative">
              {/* Timeline */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2" />

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                {dataLifecycle.map((phase, i) => (
                  <div key={i} className="relative">
                    <Card className="border-border bg-card h-full">
                      <CardContent className="pt-6">
                        <div className="flex flex-col items-center text-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3 relative z-10">
                            <phase.icon className="h-6 w-6 text-primary" />
                          </div>
                          <Badge variant="secondary" className="mb-2">
                            {i + 1}
                          </Badge>
                          <h4 className="font-semibold text-foreground mb-1">{phase.phase}</h4>
                          <p className="text-xs text-muted-foreground">{phase.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <Card className="mt-8 border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">SQL et le cycle de vie</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold text-foreground mb-2">Création</h4>
                    <pre className="text-sm font-mono text-muted-foreground">
                      INSERT INTO ... WITH validation constraints
                    </pre>
                  </div>
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold text-foreground mb-2">Archivage</h4>
                    <pre className="text-sm font-mono text-muted-foreground">
                      INSERT INTO archive SELECT * FROM table WHERE date {"<"} ...
                    </pre>
                  </div>
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold text-foreground mb-2">Suppression</h4>
                    <pre className="text-sm font-mono text-muted-foreground">
                      DELETE FROM table WHERE retention_date {"<"} NOW()
                    </pre>
                  </div>
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold text-foreground mb-2">Audit</h4>
                    <pre className="text-sm font-mono text-muted-foreground">Triggers + audit_log table</pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roles Tab */}
          <TabsContent value="roles" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Gestion des rôles et permissions SQL</h2>
            <p className="text-muted-foreground mb-6">
              SQL offre des mécanismes natifs pour gérer les accès aux données. Voici les commandes essentielles.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">GRANT - Accorder des droits</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="rounded-lg border border-border bg-secondary/50 p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre-wrap">
                    {`-- Accorder SELECT sur une table
GRANT SELECT ON clients TO 'analyst';

-- Accorder plusieurs permissions
GRANT SELECT, INSERT, UPDATE 
ON commandes 
TO 'sales_team';

-- Accorder tous les droits
GRANT ALL PRIVILEGES 
ON database.* 
TO 'admin';`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">REVOKE - Retirer des droits</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="rounded-lg border border-border bg-secondary/50 p-4 text-sm font-mono text-foreground overflow-x-auto whitespace-pre-wrap">
                    {`-- Retirer un droit spécifique
REVOKE DELETE ON clients 
FROM 'support';

-- Retirer tous les droits
REVOKE ALL PRIVILEGES 
ON database.* 
FROM 'former_employee';

-- Retirer et supprimer l'utilisateur
DROP USER 'former_employee';`}
                  </pre>
                </CardContent>
              </Card>
            </div>

            <Card className="border-chart-3/30 bg-chart-3/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-chart-3" />
                  <CardTitle className="text-lg text-foreground">Principe du moindre privilège</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Chaque utilisateur ne doit avoir que les droits strictement nécessaires à son travail. Exemples :
                </p>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    { role: "Analyste", rights: "SELECT uniquement", color: "chart-5" },
                    { role: "Support", rights: "SELECT, UPDATE (certaines colonnes)", color: "chart-3" },
                    { role: "Admin", rights: "ALL (avec audit)", color: "destructive" },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg border border-border bg-background p-4">
                      <Badge variant="secondary" className="mb-2">
                        {item.role}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{item.rights}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/modules/rgpd">Section précédente</Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/modules/challenge">
              Challenge Final
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
