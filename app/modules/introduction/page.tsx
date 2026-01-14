import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { IntroTimeline } from "@/components/intro-timeline"
import { IntroHero } from "@/components/intro-hero"
import { IntroContent } from "@/components/intro-content"

export default function IntroductionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <IntroHero />
        <IntroTimeline />
        <IntroContent />
      </main>
      <Footer />
    </div>
  )
}
