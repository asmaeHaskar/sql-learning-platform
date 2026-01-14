import type { LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface KPICardProps {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: LucideIcon
}

export function KPICard({ label, value, change, trend, icon: Icon }: KPICardProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <Badge
            variant="secondary"
            className={trend === "up" ? "bg-chart-5/10 text-chart-5" : "bg-destructive/10 text-destructive"}
          >
            {change}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </CardContent>
    </Card>
  )
}
