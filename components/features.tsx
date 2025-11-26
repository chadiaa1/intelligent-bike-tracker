import { MapPin, Bell, Shield, Smartphone, Zap, Cloud } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "Real-Time GPS Tracking",
    description: "Track your bike anywhere in the world with live GPS updates every 10 seconds.",
  },
  {
    icon: Bell,
    title: "Instant Theft Alerts",
    description: "Get immediate notifications when unauthorized movement or tampering is detected.",
  },
  {
    icon: Shield,
    title: "AI-Powered Detection",
    description: "Machine learning algorithms identify suspicious patterns and potential threats.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Control",
    description: "Manage everything from your phone. Lock, unlock, and monitor from anywhere.",
  },
  {
    icon: Zap,
    title: "90-Day Battery Life",
    description: "Long-lasting battery means months of protection without charging.",
  },
  {
    icon: Cloud,
    title: "Cloud Backup",
    description: "Your bike location and history securely stored and accessible anytime.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Powerful Protection Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to keep your bike safe and secure in one intelligent device.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className="p-6 rounded-xl border border-border/40 hover:border-accent/40 transition-colors bg-background"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
