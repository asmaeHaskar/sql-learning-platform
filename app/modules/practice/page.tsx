import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PracticeModule } from "@/components/practice-module"

export default function PracticePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <PracticeModule />
      </main>
      <Footer />
    </div>
  )
}
