import { Github, Twitter, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">🚴</span>
              </div>
              <span className="font-bold text-xl">BikeGuard</span>
            </div>
            <p className="text-primary-foreground/60 text-sm">Intelligent bike protection for the modern cyclist.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">© 2025 BikeGuard. All rights reserved.</p>

          <div className="flex gap-4">
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition">
              <Github size={20} />
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
