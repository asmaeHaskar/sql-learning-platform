import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GovernanceModule } from "@/components/governance-module"

export default function GovernancePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <GovernanceModule />
      </main>
      <Footer />
    </div>
  )
}
