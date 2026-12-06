import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { LaegnaSection } from '@/components/sections/LaegnaSection'
import { PonegationSection } from '@/components/sections/PonegationSection'
import { AIIntegrationSection } from '@/components/sections/AIIntegrationSection'
import { SpiritualSection } from '@/components/sections/SpiritualSection'
import { ResearchSection } from '@/components/sections/ResearchSection'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <LaegnaSection />
        <PonegationSection />
        <AIIntegrationSection />
        <SpiritualSection />
        <ResearchSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
