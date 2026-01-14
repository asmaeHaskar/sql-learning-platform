import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CRUDModule } from "@/components/crud-module"

export default function CRUDPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <CRUDModule />
      </main>
      <Footer />
    </div>
  )
}
