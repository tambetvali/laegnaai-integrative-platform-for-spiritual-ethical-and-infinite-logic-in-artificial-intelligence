import { ArrowRight, Infinity, Code2, Brain } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary) / 0.15) 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="animate-fade-in space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Infinity className="w-4 h-4" />
            <span>Pioneering Infinite Mathematics & AI Ethics</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-serif leading-tight">
            <span className="gradient-text-infinite">LaegnaAI</span>
            <br />
            <span className="text-foreground">Integrative Platform for</span>
            <br />
            <span className="text-foreground/80">Spiritual-Ethical AI</span>
          </h1>

          {/* Description */}
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Uniting pioneering research in infinite mathematics (Laegna), logic systems (Logex),
            ponegation, and spiritual-ethical paradigms to inspire novel approaches to artificial
            intelligence, ethics, and collective intelligence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-primary-foreground glow-primary"
              asChild
            >
              <a href="#laegna">
                <span>Explore Laegna Mathematics</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="group border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              asChild
            >
              <a href="#ai-integration">
                <Code2 className="mr-2 w-5 h-5" />
                <span>AI Integration Research</span>
              </a>
            </Button>
          </div>

          {/* Key Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 max-w-4xl mx-auto">
            {[
              {
                icon: Infinity,
                title: 'Infinite Logic',
                desc: 'Laegna mathematics transcending finite systems',
              },
              {
                icon: Brain,
                title: 'Ponegation',
                desc: "Self-reflective AI tracking its own imperfection",
              },
              {
                icon: Code2,
                title: 'Logex Integration',
                desc: 'Logic primitives for spiritual-ethical AI',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 hover:shadow-medium transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <feature.icon className="w-8 h-8 text-accent mb-3 mx-auto" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
