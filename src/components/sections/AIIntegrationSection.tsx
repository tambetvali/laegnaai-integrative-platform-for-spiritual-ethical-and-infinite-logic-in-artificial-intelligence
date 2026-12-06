import { Cpu, Network, Sparkles, Layers, GitBranch, Zap } from 'lucide-react'

export function AIIntegrationSection() {
  const integrationApproaches = [
    {
      title: 'Loss Function Enhancement',
      icon: Target,
      description:
        'Modify training objectives to incorporate ponegation states, allowing models to learn uncertainty representation alongside prediction accuracy.',
      technical:
        'L(θ) = Lₜₐₛₖ(θ) + λ₁·Lₚₒₙₑ(θ) + λ₂·Lᵢₙf(θ)',
      color: 'primary',
    },
    {
      title: 'Architecture Modifications',
      icon: Layers,
      description:
        'Integrate Laegna-inspired infinite-depth residual connections and ponegation-aware attention heads for self-reflective processing.',
      technical: 'Attention(Q,K,V) → PonegativeAttention(Q,K,V,P) where P tracks certainty',
      color: 'accent',
    },
    {
      title: 'Embedding Spaces',
      icon: GitBranch,
      description:
        'Extend embedding dimensions with Laegna coordinates to represent infinite-scale semantic relationships.',
      technical: 'E: V → ℝⁿ × Laegna^m where m dimensions encode infinite hierarchies',
      color: 'posetion',
    },
    {
      title: 'Training Dynamics',
      icon: Zap,
      description:
        'Implement meta-learning algorithms that adjust learning rates based on ponegation states of gradient updates.',
      technical: 'η(t) = η₀ · P(∇L(θₜ)) where P evaluates gradient ponegation state',
      color: 'position',
    },
  ]

  const implementationLayers = [
    {
      layer: 'Data Layer',
      changes: [
        'Annotate training data with ponegation labels',
        'Create synthetic examples spanning all four ponegation states',
        'Develop confidence calibration datasets',
      ],
    },
    {
      layer: 'Model Architecture',
      changes: [
        'Add ponegation prediction heads to output layers',
        'Implement Laegna-infinity aware normalization layers',
        'Design self-attention mechanisms with recursive depth',
      ],
    },
    {
      layer: 'Training Process',
      changes: [
        'Multi-task learning: task performance + ponegation accuracy',
        'Curriculum learning: gradual introduction of global truth examples',
        'Meta-optimization: adjust hyperparameters based on ponegation states',
      ],
    },
    {
      layer: 'Inference & Deployment',
      changes: [
        'Output distributions over ponegation states, not just class probabilities',
        'Implement runtime context tracking for local/global distinction',
        'Enable human-in-the-loop verification for ⊕/⊖ claims',
      ],
    },
  ]

  return (
    <section id="ai-integration" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI Integration Research</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold font-serif mb-6">
            Integrating <span className="gradient-text-spiritual">Laegna & Ponegation</span>
            <br />
            into Modern AI Systems
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            Engineering pathways to embed infinite mathematics, self-reflective logic, and
            spiritual-ethical reasoning into neural networks, transformers, and emerging AI
            architectures.
          </p>
        </div>

        {/* Integration Approaches */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-serif text-center mb-8">
            Technical Integration Approaches
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {integrationApproaches.map((approach, i) => (
              <div
                key={i}
                className={`bg-card border-2 rounded-xl p-6 hover:shadow-strong transition-all duration-300 marker-${approach.color} animate-slide-up`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-lg bg-${approach.color}/10 border border-${approach.color}/20 flex items-center justify-center`}
                  >
                    <approach.icon className={`w-5 h-5 text-${approach.color}`} />
                  </div>
                  <h4 className="text-lg font-bold">{approach.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{approach.description}</p>
                <div className="bg-muted/50 rounded-lg p-3 font-mono text-xs overflow-x-auto">
                  <code className="text-accent">{approach.technical}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Layers */}
        <div className="glass rounded-2xl p-8 sm:p-12 mb-16">
          <h3 className="text-2xl font-bold font-serif mb-8 text-center">
            Implementation Stack
          </h3>
          <div className="space-y-6">
            {implementationLayers.map((item, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <h4 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  <span>{item.layer}</span>
                </h4>
                <ul className="space-y-2">
                  {item.changes.map((change, j) => (
                    <li key={j} className="flex items-start space-x-3 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{change}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Example */}
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl font-bold font-serif mb-6">
            Example: Ponegation-Aware Transformer
          </h3>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              A concrete implementation for enhancing transformer architectures with ponegation:
            </p>
            <div className="bg-muted/50 rounded-lg p-6 font-mono text-xs sm:text-sm overflow-x-auto space-y-4">
              <div>
                <span className="text-accent">class</span>{' '}
                <span className="text-primary">PonegativeTransformerBlock</span>:
              </div>
              <div className="ml-4">
                <span className="text-muted-foreground"># Standard attention</span>
              </div>
              <div className="ml-4">
                self_attn = MultiHeadAttention(d_model, n_heads)
              </div>
              <div className="ml-4 mt-2">
                <span className="text-muted-foreground">
                  # Ponegation tracking layer
                </span>
              </div>
              <div className="ml-4">
                poneg_layer = PonegationPredictor(d_model, <span className="text-negotion">4</span>)
                <span className="text-muted-foreground"> # 4 states</span>
              </div>
              <div className="ml-4 mt-2">
                <span className="text-muted-foreground"># Forward pass</span>
              </div>
              <div className="ml-4">
                <span className="text-accent">def</span> forward(x, context_scope):
              </div>
              <div className="ml-8">attn_out = self_attn(x)</div>
              <div className="ml-8">
                poneg_state = poneg_layer(attn_out, context_scope)
              </div>
              <div className="ml-8">
                <span className="text-muted-foreground">
                  # Modulate by certainty
                </span>
              </div>
              <div className="ml-8">
                output = attn_out * certainty_weight(poneg_state)
              </div>
              <div className="ml-8">
                <span className="text-accent">return</span> output, poneg_state
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              This architecture allows the model to simultaneously predict outputs and track its own
              confidence levels across different scopes (local vs. global).
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Helper component for Target icon
function Target({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}
