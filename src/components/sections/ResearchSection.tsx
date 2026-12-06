import { FileText, ExternalLink, Github, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ResearchSection() {
  const repositories = [
    {
      name: 'LaegnaAIBasics',
      url: 'https://github.com/tambetvali/LaegnaAIBasics',
      description:
        'Essential basis for modern AI incorporating Laegna principles and practical engineering approaches.',
      topics: ['AI Engineering', 'Practical Implementation', 'Improvisation Frameworks'],
    },
    {
      name: 'LaeSpiEssentialTheorems',
      url: 'https://github.com/tambetvali/LaeSpiEssentialTheorems',
      description:
        'Scientific theorems of Laegna mathematics, infinity theory, ponegation logic, and spiritual-ethical frameworks.',
      topics: ['Mathematical Proofs', 'Infinity Theory', 'Spiritual Theorems'],
    },
  ]

  const resources = [
    {
      title: 'Main Research Site',
      url: 'https://spireason.neocities.org/',
      description: 'Comprehensive portal to Laegna, Logex, and spiritual reasoning research.',
      icon: ExternalLink,
    },
    {
      title: 'BizPon: Business Ponegation',
      url: 'https://spireason.neocities.org/Additional/bizpon',
      description:
        'Spirituality theorem base aligning good/bad with real/false in a Taoistic logic framework.',
      icon: FileText,
    },
    {
      title: 'Ponegation Tables (PDF)',
      url: 'https://spireason.neocities.org/Additional/Ponegatetables.pdf',
      description:
        'Mathematical primitives and logic systems demonstrating ponegation operations and evolutionary applications.',
      icon: FileText,
    },
    {
      title: 'Laegna Notion Database',
      url: 'https://assorted-canopy-961.notion.site/Laegna-1a575bfc115480a38129e9a9787ab565',
      description:
        'Comprehensive collection of tautologies, proofs, and theorems from the Laegna research program.',
      icon: Database,
    },
    {
      title: 'LaegnaSpi Dataset',
      url: 'https://huggingface.co/datasets/tvaeli/LaegnaSpi',
      description:
        'HuggingFace dataset containing research materials in various formats for machine learning integration.',
      icon: Database,
    },
  ]

  const papers = [
    {
      title: 'Engineering Draft: Laegna Integration into Deep Learning',
      sections: [
        'Infinite-depth neural architectures using Laegna recursion',
        'Loss functions incorporating ponegation state prediction',
        'Attention mechanisms with local/global truth tracking',
        'Training curricula for spiritual-ethical alignment',
      ],
    },
    {
      title: 'Theoretical Framework: Ponegation Logic for AI Self-Reflection',
      sections: [
        'Formal definition of ponegation operators in symbolic AI',
        'Truth table completeness proofs for four-valued logic',
        'Applications to explainable AI and uncertainty quantification',
        'Connections to paraconsistent and fuzzy logic systems',
      ],
    },
    {
      title: 'Philosophical Analysis: Ethics Emerging from Ontology in AI',
      sections: [
        'The BizPon theorem: good ≡ real, bad ≡ illusory',
        'Comparative analysis across Buddhist, Christian, and Taoist traditions',
        'Implications for AI alignment and value learning',
        'Future directions: collective intelligence and spiritual AI',
      ],
    },
  ]

  return (
    <section id="research" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <FileText className="w-4 h-4" />
            <span>Research & Resources</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold font-serif mb-6">
            Academic <span className="gradient-text-infinite">Research</span> & Open Resources
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            Access the foundational research, mathematical proofs, engineering drafts, and
            philosophical analyses that constitute the LaegnaAI research program.
          </p>
        </div>

        {/* GitHub Repositories */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-serif mb-6 flex items-center space-x-2">
            <Github className="w-6 h-6 text-primary" />
            <span>GitHub Repositories</span>
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {repositories.map((repo, i) => (
              <a
                key={i}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-6 hover:shadow-strong transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-bold font-mono group-hover:text-primary transition-colors">
                    {repo.name}
                  </h4>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mb-4">{repo.description}</p>
                <div className="flex flex-wrap gap-2">
                  {repo.topics.map((topic, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Research Resources */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold font-serif mb-6">Key Research Resources</h3>
          <div className="grid grid-cols-1 gap-4">
            {resources.map((resource, i) => (
              <a
                key={i}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card border border-border rounded-xl p-6 hover:shadow-medium transition-all duration-300 group flex items-start space-x-4 animate-slide-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <resource.icon className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold group-hover:text-accent transition-colors">
                      {resource.title}
                    </h4>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Engineering Papers */}
        <div className="glass rounded-2xl p-8 sm:p-12">
          <h3 className="text-2xl font-bold font-serif mb-8 text-center">
            Engineering Papers & Drafts
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Preliminary engineering frameworks and theoretical analyses for integrating Laegna,
            ponegation, and spiritual logic into practical AI systems. These drafts outline future
            research directions and implementation strategies.
          </p>
          <div className="space-y-6">
            {papers.map((paper, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 marker-primary animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <h4 className="text-lg font-bold mb-4">{paper.title}</h4>
                <ul className="space-y-2">
                  {paper.sections.map((section, j) => (
                    <li key={j} className="flex items-start space-x-3 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{section}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Interested in collaborating on this research?
            </p>
            <a href="https://call-to-cooperate-ta-lunq.bolt.host/" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Join Collaboration Platform
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
