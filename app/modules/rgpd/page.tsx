import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RGPDModule } from "@/components/rgpd-module"

export default function RGPDPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <RGPDModule />
      </main>
      <Footer />
    </div>
  )
}
