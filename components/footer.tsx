import Link from "next/link"
import { Database } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30 px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Database className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">SQL Learning Lab</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Plateforme pédagogique innovante pour l'apprentissage du SQL et de la gestion des données. Projet
              académique combinant créativité et compréhension technique.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Modules</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/modules/introduction"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Introduction
                </Link>
              </li>
              <li>
                <Link href="/modules/crud" className="text-muted-foreground hover:text-foreground transition-colors">
                  SQL Fondamental
                </Link>
              </li>
              <li>
                <Link
                  href="/modules/practice"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Modules Pratiques
                </Link>
              </li>
              <li>
                <Link
                  href="/modules/dashboards"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  KPIs & Dashboards
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Avancé</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/modules/business"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Business Strategy
                </Link>
              </li>
              <li>
                <Link href="/modules/rgpd" className="text-muted-foreground hover:text-foreground transition-colors">
                  RGPD & Sécurité
                </Link>
              </li>
              <li>
                <Link
                  href="/modules/governance"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Data Governance
                </Link>
              </li>
              <li>
                <Link
                  href="/modules/challenge"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Challenge Final
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SQL Learning Lab. Projet académique.
          </p>
          <p className="text-sm text-muted-foreground">
            Conçu pour l'apprentissage du SQL et de la gouvernance des données.
          </p>
        </div>
      </div>
    </footer>
  )
}
