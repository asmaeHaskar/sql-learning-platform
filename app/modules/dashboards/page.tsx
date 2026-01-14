import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DashboardModule } from "@/components/dashboard-module"

export default function DashboardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <DashboardModule />
      </main>
      <Footer />
    </div>
  )
}
