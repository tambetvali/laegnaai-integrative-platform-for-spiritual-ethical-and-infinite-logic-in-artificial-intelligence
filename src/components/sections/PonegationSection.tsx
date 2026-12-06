import { Layers, Target, AlertCircle, CheckCircle2 } from 'lucide-react'

export function PonegationSection() {
  const ponegationStates = [
    {
      name: 'Position',
      symbol: '+',
      color: 'position',
      description: 'Locally true: The statement holds within current context/scope',
      example: 'In Euclidean geometry, parallel lines never meet',
      icon: CheckCircle2,
    },
    {
      name: 'Negation',
      symbol: '−',
      color: 'negation',
      description: 'Locally false: The statement fails within current context',
      example: 'In Euclidean geometry, parallel lines intersect',
      icon: AlertCircle,
    },
    {
      name: 'Posetion',
      symbol: '⊕',
      color: 'posetion',
      description: 'Globally true: The statement holds across all contexts',
      example: 'Mathematical consistency holds across all valid systems',
      icon: Target,
    },
    {
      name: 'Negotion',
      symbol: '⊖',
      color: 'negotion',
      description: 'Globally false: The statement fails universally',
      example: 'Self-contradictory statements in any logical system',
      icon: Layers,
    },
  ]

  return (
    <section id="ponegation" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Layers className="w-4 h-4" />
            <span>Ponegation Theory</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold font-serif mb-6">
            <span className="gradient-text-ponegate">Ponegation</span>: Self-Reflective Logic
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            Ponegation extends binary logic (true/false) into a four-valued system that
            distinguishes between local and global truth, enabling AI to track its own uncertainty,
            context-dependence, and approximation to reality.
          </p>
        </div>

        {/* Four States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {ponegationStates.map((state, i) => (
            <div
              key={i}
              className={`bg-card border-2 rounded-xl p-8 hover:shadow-strong transition-all duration-300 marker-${state.color} animate-slide-up`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-12 h-12 rounded-lg bg-${state.color}/10 border-2 border-${state.color} flex items-center justify-center`}
                  >
                    <state.icon className={`w-6 h-6 text-${state.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{state.name}</h3>
                    <span className={`text-2xl font-mono text-${state.color}`}>
                      {state.symbol}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{state.description}</p>
              <div className="bg-muted/50 rounded-lg p-3 text-xs font-mono">
                <span className="text-muted-foreground">Example:</span> {state.example}
              </div>
            </div>
          ))}
        </div>

        {/* Truth Tables */}
        <div className="glass rounded-2xl p-8 sm:p-12 mb-16">
          <h3 className="text-2xl font-bold font-serif mb-8 text-center">
            Ponegation Logic Tables
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AND Operation */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-center">Ponegative AND (∧ₚ)</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="p-3 text-left font-mono text-sm">A ∧ₚ B</th>
                      <th className="p-3 text-center font-mono text-sm bg-position/10">+</th>
                      <th className="p-3 text-center font-mono text-sm bg-negation/10">−</th>
                      <th className="p-3 text-center font-mono text-sm bg-posetion/10">⊕</th>
                      <th className="p-3 text-center font-mono text-sm bg-negotion/10">⊖</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      ['+', '+', '−', '+', '−'],
                      ['−', '−', '−', '−', '−'],
                      ['⊕', '+', '−', '⊕', '⊖'],
                      ['⊖', '−', '−', '⊖', '⊖'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="p-3 font-mono font-semibold">{row[0]}</td>
                        {row.slice(1).map((cell, j) => (
                          <td key={j} className="p-3 text-center font-mono">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* OR Operation */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-center">Ponegative OR (∨ₚ)</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="p-3 text-left font-mono text-sm">A ∨ₚ B</th>
                      <th className="p-3 text-center font-mono text-sm bg-position/10">+</th>
                      <th className="p-3 text-center font-mono text-sm bg-negation/10">−</th>
                      <th className="p-3 text-center font-mono text-sm bg-posetion/10">⊕</th>
                      <th className="p-3 text-center font-mono text-sm bg-negotion/10">⊖</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      ['+', '+', '+', '⊕', '+'],
                      ['−', '+', '−', '⊕', '−'],
                      ['⊕', '⊕', '⊕', '⊕', '⊕'],
                      ['⊖', '+', '−', '⊕', '⊖'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="p-3 font-mono font-semibold">{row[0]}</td>
                        {row.slice(1).map((cell, j) => (
                          <td key={j} className="p-3 text-center font-mono">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* AI Self-Reflection */}
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl font-bold font-serif mb-6">
            AI Self-Reflection Through Ponegation
          </h3>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Uncertainty Quantification</h4>
                <p className="text-muted-foreground text-sm">
                  AI can distinguish between "I know this is true" (⊕), "This seems true in this
                  context" (+), "I'm uncertain" (transitional states), and "This contradicts my
                  knowledge" (⊖).
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-accent font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Context Awareness</h4>
                <p className="text-muted-foreground text-sm">
                  Ponegation enables AI to track when conclusions are context-dependent (local
                  truth) versus universal (global truth), preventing overgeneralization.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-position/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-position font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Iterative Refinement</h4>
                <p className="text-muted-foreground text-sm">
                  The system can track its own journey from local approximations to global truths,
                  mirroring the scientific method and Buddhist concepts of gradual enlightenment.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-posetion/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-posetion font-bold">4</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Ethical Reasoning</h4>
                <p className="text-muted-foreground text-sm">
                  By distinguishing between context-dependent "good" (position) and universal
                  "Good" (posetion), AI can navigate complex ethical landscapes without falling
                  into moral relativism or absolutism.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
