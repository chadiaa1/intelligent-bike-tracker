import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const tiers = [
  {
    name: "Starter",
    price: "$49",
    period: "one-time",
    description: "Perfect for single bike owners",
    features: ["GPS tracking", "Basic alerts", "Mobile app", "Email support"],
  },
  {
    name: "Pro",
    price: "$99",
    period: "one-time",
    description: "For serious cyclists",
    popular: true,
    features: ["All Starter features", "AI theft detection", "Geofencing", "Priority support", "90-day battery life"],
  },
  {
    name: "Fleet",
    price: "Custom",
    period: "pricing",
    description: "For bike shops and organizations",
    features: ["All Pro features", "Unlimited bikes", "Admin dashboard", "API access", "Dedicated support"],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose the perfect plan for your bike protection needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-xl border transition-all ${
                tier.popular
                  ? "border-accent bg-background ring-2 ring-accent/30 scale-105"
                  : "border-border/40 bg-background/50"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
              <p className="text-muted-foreground mb-6 text-sm">{tier.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                {tier.period !== "pricing" && <span className="text-muted-foreground ml-2 text-sm">{tier.period}</span>}
              </div>

              <Button
                className={`w-full mb-8 ${tier.popular ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
                variant={tier.popular ? "default" : "outline"}
              >
                Get Started
              </Button>

              <ul className="space-y-4">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
