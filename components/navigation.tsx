"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Database, Menu, X, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const modules = [
  { name: "Introduction & Historique", href: "/modules/introduction", section: 1 },
  { name: "SQL Fondamental (CRUD)", href: "/modules/crud", section: 2 },
  { name: "Modules Pratiques", href: "/modules/practice", section: 3 },
  { name: "KPIs & Dashboards", href: "/modules/dashboards", section: 4 },
  { name: "Business Strategy", href: "/modules/business", section: 5 },
  { name: "Réglementation (RGPD)", href: "/modules/rgpd", section: 6 },
  { name: "Data Governance", href: "/modules/governance", section: 7 },
  { name: "Challenge Final", href: "/modules/challenge", section: 8 },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Database className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold text-foreground">SQL Learning Lab</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                Modules
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {modules.map((module) => (
                <DropdownMenuItem key={module.href} asChild>
                  <Link href={module.href} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary">
                      {module.section}
                    </span>
                    <span>{module.name}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/modules/practice" className="text-muted-foreground transition-colors hover:text-foreground">
            Éditeur SQL
          </Link>
          <Link href="/modules/dashboards" className="text-muted-foreground transition-colors hover:text-foreground">
            Dashboards
          </Link>
          <Link href="/modules/challenge" className="text-muted-foreground transition-colors hover:text-foreground">
            Challenge
          </Link>
        </div>

        <div className="hidden lg:flex">
          <Button asChild>
            <Link href="/modules/introduction">Commencer</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {modules.map((module) => (
              <Link
                key={module.href}
                href={module.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary">
                  {module.section}
                </span>
                <span>{module.name}</span>
              </Link>
            ))}
            <div className="pt-4">
              <Button asChild className="w-full">
                <Link href="/modules/introduction">Commencer</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
