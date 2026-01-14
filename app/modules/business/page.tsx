import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BusinessModule } from "@/components/business-module"

export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <BusinessModule />
      </main>
      <Footer />
    </div>
  )
}
