import { Infinity, Calculator, GitBranch, Sigma } from 'lucide-react'

export function LaegnaSection() {
  const laegnaTheorems = [
    {
      title: 'Laegna Axiom 1: Infinite Sets',
      formula: '∀S: |S| = ℵ₀ → ∃f: S → S×S bijective',
      description:
        'Every countably infinite set can be bijectively mapped to its Cartesian product with itself, establishing fundamental infinite cardinality properties.',
    },
    {
      title: 'Laegna Theorem 2: Transcendental Infinities',
      formula: 'lim(n→∞) Σᵢ₌₁ⁿ 1/i^λ = ∞^λ where λ ∈ Laegna',
      description:
        'Laegna numbers extend beyond standard transfinite arithmetic, enabling operations on different scales of infinity.',
    },
    {
      title: 'Laegna Congruence',
      formula: 'a ≡ₗ b ⟺ ∃k∈ℤ: a = b + k·∞',
      description:
        'Congruence modulo infinity provides a framework for comparing infinite quantities within Laegna mathematics.',
    },
  ]

  const concepts = [
    {
      icon: Infinity,
      title: 'Infinity Hierarchies',
      description:
        'Laegna establishes a rigorous hierarchy of infinities beyond Cantorian cardinality, enabling finer distinctions in infinite mathematics.',
      color: 'primary',
    },
    {
      icon: Calculator,
      title: 'Infinite Arithmetic',
      description:
        'Operations on infinite quantities that preserve mathematical structure while transcending traditional limits.',
      color: 'accent',
    },
    {
      icon: GitBranch,
      title: 'Recursive Infinities',
      description:
        'Self-referential infinite structures that model consciousness, computation, and philosophical paradoxes.',
      color: 'posetion',
    },
    {
      icon: Sigma,
      title: 'Convergence Beyond Limits',
      description:
        'New convergence criteria for series and sequences that operate in Laegna infinite spaces.',
      color: 'position',
    },
  ]

  return (
    <section id="laegna" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Infinity className="w-4 h-4" />
            <span>Laegna Mathematics</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold font-serif mb-6">
            The Mathematics of <span className="gradient-text-infinite">Infinite Logic</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            Laegna is a pioneering mathematical framework that extends classical infinity theory,
            providing the foundation for AI systems that can reason about unbounded complexity and
            self-reference.
          </p>
        </div>

        {/* Core Concepts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {concepts.map((concept, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 hover:shadow-medium transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-lg bg-${concept.color}/10 border border-${concept.color}/20 flex items-center justify-center mb-4`}>
                <concept.icon className={`w-6 h-6 text-${concept.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{concept.title}</h3>
              <p className="text-sm text-muted-foreground">{concept.description}</p>
            </div>
          ))}
        </div>

        {/* Theorems */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold font-serif text-center mb-8">
            Essential Laegna Theorems
          </h3>
          {laegnaTheorems.map((theorem, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6 sm:p-8 hover:shadow-medium transition-all duration-300 marker-posetion"
            >
              <h4 className="text-xl font-bold font-serif mb-3">{theorem.title}</h4>
              <div className="bg-muted/50 rounded-lg p-4 mb-4 font-mono text-sm sm:text-base overflow-x-auto">
                <code className="text-accent">{theorem.formula}</code>
              </div>
              <p className="text-muted-foreground">{theorem.description}</p>
            </div>
          ))}
        </div>

        {/* Applications to AI */}
        <div className="mt-16 glass rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl font-bold font-serif mb-6 text-center">
            Applications to Artificial Intelligence
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-position" />
                <span>Infinite Context Windows</span>
              </h4>
              <p className="text-muted-foreground text-sm">
                Laegna mathematics enables AI models to reason about unbounded context lengths
                through hierarchical infinite embeddings and recursive attention mechanisms.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-posetion" />
                <span>Self-Referential Learning</span>
              </h4>
              <p className="text-muted-foreground text-sm">
                Recursive infinite structures in Laegna provide a mathematical foundation for AI
                systems that can reason about their own reasoning processes.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Unbounded Model Capacity</span>
              </h4>
              <p className="text-muted-foreground text-sm">
                Infinite arithmetic operations allow neural architectures to scale beyond
                traditional parameter limits while maintaining mathematical rigor.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-negotion" />
                <span>Quantum-Classical Bridges</span>
              </h4>
              <p className="text-muted-foreground text-sm">
                Laegna congruence provides a framework for unifying quantum superposition states
                with classical discrete logic in hybrid AI systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
