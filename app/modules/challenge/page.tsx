import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ChallengeModule } from "@/components/challenge-module"

export default function ChallengePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <ChallengeModule />
      </main>
      <Footer />
    </div>
  )
}
