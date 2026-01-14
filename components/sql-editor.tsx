"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Play,
  Trash2,
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Table,
  Database,
  Download,
  Copy,
  Loader2,
} from "lucide-react"
import type { QueryResult, TableInfo, SQLExercise } from "@/lib/sql-engine"
import { sampleSchemas } from "@/lib/sql-engine"

interface SqlJsDatabase {
  exec: (sql: string) => { columns: string[]; values: unknown[][] }[]
  run: (sql: string) => void
  getRowsModified: () => number
  close: () => void
}

interface SqlJsStatic {
  Database: new () => SqlJsDatabase
}

interface SQLEditorProps {
  exercise?: SQLExercise
  schema?: "ecommerce" | "hospital"
  onSuccess?: () => void
  showTables?: boolean
}

async function initializeSqlJs(): Promise<SqlJsStatic> {
  // Fetch the WASM binary first
  const wasmResponse = await fetch("https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.wasm")
  const wasmBinary = await wasmResponse.arrayBuffer()

  // Now dynamically import sql.js from esm.sh which provides proper ESM exports
  const initSqlJs = (await import("https://esm.sh/sql.js@1.10.3")).default

  // Initialize with the pre-fetched WASM binary
  return await initSqlJs({ wasmBinary })
}

export function SQLEditor({ exercise, schema = "ecommerce", onSuccess, showTables = true }: SQLEditorProps) {
  const [db, setDb] = useState<SqlJsDatabase | null>(null)
  const [SQL, setSQL] = useState<SqlJsStatic | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState(exercise?.initialQuery || "SELECT * FROM clients;")
  const [result, setResult] = useState<QueryResult | null>(null)
  const [tables, setTables] = useState<TableInfo[]>([])
  const [isExecuting, setIsExecuting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const loadDatabase = async () => {
      try {
        const sqlJs = await initializeSqlJs()
        setSQL(sqlJs)
        const database = new sqlJs.Database()
        database.run(sampleSchemas[schema])
        setDb(database)
        loadTables(database)
      } catch (error) {
        console.error("[v0] SQL.js initialization error:", error)
        setResult({
          columns: [],
          values: [],
          rowCount: 0,
          error:
            "Erreur d'initialisation de la base de données: " +
            (error instanceof Error ? error.message : String(error)),
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadDatabase()
  }, [schema])

  // Load table information
  const loadTables = useCallback((database: SqlJsDatabase) => {
    try {
      const tableResult = database.exec(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
      )
      if (tableResult.length > 0) {
        const tableNames = tableResult[0].values.map((row) => row[0] as string)
        const tableInfos: TableInfo[] = []

        for (const tableName of tableNames) {
          const columnsResult = database.exec(`PRAGMA table_info(${tableName});`)
          const countResult = database.exec(`SELECT COUNT(*) FROM ${tableName};`)

          tableInfos.push({
            name: tableName,
            columns:
              columnsResult[0]?.values.map((col) => ({
                name: col[1] as string,
                type: col[2] as string,
                notnull: col[3] as number,
                pk: col[5] as number,
              })) || [],
            rowCount: (countResult[0]?.values[0]?.[0] as number) || 0,
          })
        }

        setTables(tableInfos)
      }
    } catch (error) {
      console.error("[v0] Error loading tables:", error)
    }
  }, [])

  // Execute query
  const executeQuery = useCallback(() => {
    if (!db || !query.trim()) return

    setIsExecuting(true)
    setIsSuccess(false)
    const startTime = performance.now()

    try {
      // Split multiple statements and execute each
      const statements = query.split(";").filter((s) => s.trim())
      let lastResult: QueryResult | null = null

      for (const statement of statements) {
        const trimmed = statement.trim()
        if (!trimmed) continue

        const isSelect = trimmed.toUpperCase().startsWith("SELECT")
        const results = db.exec(trimmed + ";")

        if (isSelect && results.length > 0) {
          lastResult = {
            columns: results[0].columns,
            values: results[0].values as (string | number | null)[][],
            rowCount: results[0].values.length,
            executionTime: performance.now() - startTime,
          }
        } else {
          const changes = db.getRowsModified()
          lastResult = {
            columns: [],
            values: [],
            rowCount: 0,
            message: `Requête exécutée avec succès. ${changes} ligne(s) modifiée(s).`,
            executionTime: performance.now() - startTime,
          }
        }
      }

      if (lastResult) {
        setResult(lastResult)

        // Validate exercise if provided
        if (exercise?.validationFn && exercise.validationFn(lastResult)) {
          setIsSuccess(true)
          onSuccess?.()
        }
      }

      // Reload tables after modifications
      loadTables(db)
    } catch (error) {
      setResult({
        columns: [],
        values: [],
        rowCount: 0,
        error: error instanceof Error ? error.message : "Erreur d'exécution",
        executionTime: performance.now() - startTime,
      })
    }

    setIsExecuting(false)
  }, [db, query, exercise, onSuccess, loadTables])

  const resetDatabase = useCallback(async () => {
    if (!SQL) return

    setIsLoading(true)
    try {
      const database = new SQL.Database()
      database.run(sampleSchemas[schema])
      setDb(database)
      loadTables(database)
      setResult(null)
      setIsSuccess(false)
    } catch (error) {
      console.error("[v0] Database reset error:", error)
    }
    setIsLoading(false)
  }, [SQL, schema, loadTables])

  // Handle keyboard shortcut
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault()
        executeQuery()
      }
    },
    [executeQuery],
  )

  // Copy result to clipboard
  const copyResult = useCallback(() => {
    if (!result || result.error) return

    const header = result.columns.join("\t")
    const rows = result.values.map((row) => row.join("\t")).join("\n")
    navigator.clipboard.writeText(`${header}\n${rows}`)
  }, [result])

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Chargement de la base de données...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Exercise context */}
      {exercise && (
        <Card className={`border-2 ${isSuccess ? "border-chart-5 bg-chart-5/5" : "border-border"}`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge
                  variant="secondary"
                  className={
                    exercise.difficulty === "easy"
                      ? "bg-chart-5/10 text-chart-5"
                      : exercise.difficulty === "medium"
                        ? "bg-chart-3/10 text-chart-3"
                        : "bg-destructive/10 text-destructive"
                  }
                >
                  {exercise.difficulty === "easy" ? "Facile" : exercise.difficulty === "medium" ? "Moyen" : "Difficile"}
                </Badge>
                <Badge variant="outline" className="bg-transparent">
                  {exercise.category}
                </Badge>
                <Badge variant="outline" className="bg-transparent">
                  {exercise.context}
                </Badge>
              </div>
              {isSuccess && (
                <div className="flex items-center gap-2 text-chart-5">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">Réussi !</span>
                </div>
              )}
            </div>
            <CardTitle className="mt-2 text-lg text-foreground">{exercise.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground">{exercise.description}</p>
            <div className="rounded-lg bg-secondary/50 p-3">
              <p className="text-sm font-medium text-foreground">{exercise.objective}</p>
            </div>
            {exercise.hint && (
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{exercise.hint}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* SQL Editor */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" />
                <CardTitle className="text-base text-foreground">Éditeur SQL</CardTitle>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setQuery("")} className="h-8 gap-1">
                  <Trash2 className="h-3.5 w-3.5" />
                  Effacer
                </Button>
                <Button variant="ghost" size="sm" onClick={resetDatabase} className="h-8 gap-1">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset DB
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="code-editor min-h-[200px] w-full resize-y rounded-lg border border-border bg-secondary/50 p-4 font-mono text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Écrivez votre requête SQL ici..."
                  spellCheck={false}
                />
                <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">Ctrl+Enter pour exécuter</div>
              </div>

              <Button onClick={executeQuery} disabled={isExecuting || !query.trim()} className="w-full gap-2">
                {isExecuting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Exécution...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Exécuter la requête
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {result && (
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <Table className="h-4 w-4 text-primary" />
                  <CardTitle className="text-base text-foreground">Résultats</CardTitle>
                  {result.executionTime !== undefined && (
                    <Badge variant="secondary" className="ml-2 gap-1">
                      <Clock className="h-3 w-3" />
                      {result.executionTime.toFixed(1)} ms
                    </Badge>
                  )}
                </div>
                {!result.error && result.columns.length > 0 && (
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={copyResult} className="h-8 gap-1">
                      <Copy className="h-3.5 w-3.5" />
                      Copier
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1">
                      <Download className="h-3.5 w-3.5" />
                      Export
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {result.error ? (
                  <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>Erreur</AlertTitle>
                    <AlertDescription className="font-mono text-sm">{result.error}</AlertDescription>
                  </Alert>
                ) : result.message ? (
                  <Alert className="border-chart-5/30 bg-chart-5/5">
                    <CheckCircle2 className="h-4 w-4 text-chart-5" />
                    <AlertTitle className="text-chart-5">Succès</AlertTitle>
                    <AlertDescription>{result.message}</AlertDescription>
                  </Alert>
                ) : result.columns.length > 0 ? (
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">{result.rowCount} ligne(s) retournée(s)</div>
                    <div className="max-h-[400px] overflow-auto rounded-lg border border-border">
                      <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-secondary">
                          <tr>
                            {result.columns.map((col, i) => (
                              <th
                                key={i}
                                className="whitespace-nowrap border-b border-border px-4 py-2 text-left font-semibold text-foreground"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {result.values.map((row, i) => (
                            <tr key={i} className="hover:bg-secondary/50">
                              {row.map((cell, j) => (
                                <td key={j} className="whitespace-nowrap px-4 py-2 text-foreground">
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
                  </div>
                ) : (
                  <p className="text-muted-foreground">Aucun résultat à afficher.</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Tables sidebar */}
        {showTables && (
          <div className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-foreground">
                  <Database className="h-4 w-4 text-primary" />
                  Tables disponibles
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {tables.map((table) => (
                  <div key={table.name} className="rounded-lg border border-border bg-secondary/30 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-semibold text-foreground">{table.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {table.rowCount} lignes
                      </Badge>
                    </div>
                    <ul className="space-y-1">
                      {table.columns.map((col) => (
                        <li key={col.name} className="flex items-center gap-2 text-xs">
                          {col.pk === 1 && <span className="text-primary font-bold">PK</span>}
                          <span className="text-foreground">{col.name}</span>
                          <span className="text-muted-foreground">{col.type}</span>
                          {col.notnull === 1 && <span className="text-destructive">*</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
