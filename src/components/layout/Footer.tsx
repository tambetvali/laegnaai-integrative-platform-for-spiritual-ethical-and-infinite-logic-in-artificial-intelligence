import { Github, Mail, Infinity } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Infinity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif gradient-text-infinite">LaegnaAI</h3>
                <p className="text-xs text-muted-foreground">Infinite Logic Research</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Pioneering research in infinite mathematics, ponegation logic, and spiritual-ethical
              AI systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Research Areas</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#laegna" className="hover:text-foreground transition-colors">
                  Laegna Mathematics
                </a>
              </li>
              <li>
                <a href="#ponegation" className="hover:text-foreground transition-colors">
                  Ponegation Logic
                </a>
              </li>
              <li>
                <a href="#ai-integration" className="hover:text-foreground transition-colors">
                  AI Integration
                </a>
              </li>
              <li>
                <a href="#spiritual" className="hover:text-foreground transition-colors">
                  Spiritual Framework
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-foreground transition-colors">
                  Publications
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href="https://github.com/tambetvali"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://spireason.neocities.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Infinity className="w-4 h-4" />
                <span>SpiReason Main Site</span>
              </a>
              <a
                href="https://call-to-cooperate-ta-lunq.bolt.host/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Collaboration</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2025 LaegnaAI Research. Open knowledge for humanity.</p>
          <p className="text-xs">
            <span className="text-accent">∞</span> Built with infinite care for infinite minds{' '}
            <span className="text-accent">∞</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
