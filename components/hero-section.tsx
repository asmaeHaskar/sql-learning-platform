import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Terminal } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-20 lg:px-8 lg:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
              <Terminal className="h-4 w-4 text-primary" />
              <span>Plateforme pédagogique interactive</span>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground lg:text-6xl text-balance">
              Maîtrisez le <span className="text-primary">SQL</span> par la pratique
            </h1>

            <p className="max-w-lg text-lg text-muted-foreground text-pretty">
              Apprenez le SQL, l'analyse de données et la gouvernance avec des exercices interactifs, des cas business
              réels et des dashboards dynamiques.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/modules/introduction">
                  Commencer le parcours
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
                <Link href="/modules/practice">
                  <Play className="h-4 w-4" />
                  Essayer l'éditeur SQL
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-foreground">8</div>
                <div className="text-sm text-muted-foreground">Modules complets</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Exercices pratiques</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">Interactif</div>
              </div>
            </div>
          </div>

          {/* Right content - SQL Preview */}
          <div className="relative">
            <div className="rounded-xl border border-border bg-card p-1 shadow-2xl">
              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive/50" />
                  <div className="h-3 w-3 rounded-full bg-chart-3/50" />
                  <div className="h-3 w-3 rounded-full bg-chart-5/50" />
                </div>
                <span className="ml-2 text-sm text-muted-foreground font-mono">sql-editor.sql</span>
              </div>

              {/* Code content */}
              <div className="p-4 font-mono text-sm">
                <pre className="text-muted-foreground">
                  <code>
                    <span className="text-chart-2">SELECT</span> <span className="text-foreground">client_name</span>,{" "}
                    <span className="text-foreground">total_orders</span>,{"\n"}
                    {"       "}
                    <span className="text-chart-3">SUM</span>
                    <span className="text-muted-foreground">(</span>
                    <span className="text-foreground">amount</span>
                    <span className="text-muted-foreground">)</span> <span className="text-chart-2">AS</span>{" "}
                    <span className="text-foreground">revenue</span>
                    {"\n"}
                    <span className="text-chart-2">FROM</span> <span className="text-primary">customers</span>
                    {"\n"}
                    <span className="text-chart-2">JOIN</span> <span className="text-primary">orders</span>{" "}
                    <span className="text-chart-2">ON</span> <span className="text-foreground">customers.id</span>{" "}
                    <span className="text-muted-foreground">=</span>{" "}
                    <span className="text-foreground">orders.customer_id</span>
                    {"\n"}
                    <span className="text-chart-2">GROUP BY</span> <span className="text-foreground">client_name</span>
                    {"\n"}
                    <span className="text-chart-2">ORDER BY</span> <span className="text-foreground">revenue</span>{" "}
                    <span className="text-chart-2">DESC</span>
                    <span className="text-muted-foreground">;</span>
                  </code>
                </pre>
              </div>

              {/* Result preview */}
              <div className="border-t border-border p-4">
                <div className="mb-2 text-xs font-medium text-muted-foreground">Résultat (3 lignes)</div>
                <div className="overflow-hidden rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">client_name</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">total_orders</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr>
                        <td className="px-3 py-2 text-foreground">Entreprise A</td>
                        <td className="px-3 py-2 text-foreground">156</td>
                        <td className="px-3 py-2 text-primary font-medium">€45,230</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 text-foreground">Société B</td>
                        <td className="px-3 py-2 text-foreground">98</td>
                        <td className="px-3 py-2 text-primary font-medium">€32,150</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 text-foreground">Corp C</td>
                        <td className="px-3 py-2 text-foreground">67</td>
                        <td className="px-3 py-2 text-primary font-medium">€18,900</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
