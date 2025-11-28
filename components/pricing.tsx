import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import Link from "next/link"

const tiers = [
  {
    name: "Starter",
    price: "499",
    currency: "MAD",
    period: "unique",
    description: "Parfait pour un seul vélo",
    features: [
      "Localisation GPS en temps réel",
      "Alertes de base",
      "Application mobile",
      "Support par email",
      "Historique des trajets (30 jours)",
    ],
  },
  {
    name: "Pro",
    price: "999",
    currency: "MAD",
    period: "unique",
    description: "Pour les cyclistes sérieux",
    popular: true,
    features: [
      "Toutes les fonctionnalités Starter",
      "Détection de vol par IA",
      "Reconnaissance faciale",
      "Zones géographiques (géofencing)",
      "Support prioritaire",
      "Autonomie 90 jours",
      "Historique illimité",
    ],
  },
  {
    name: "Fleet",
    price: "Sur mesure",
    currency: "",
    period: "",
    description: "Pour magasins et organisations",
    features: [
      "Toutes les fonctionnalités Pro",
      "Vélos illimités",
      "Tableau de bord administrateur",
      "Accès API",
      "Support dédié 24/7",
      "Formation personnalisée",
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-slate-100 text-slate-700 hover:bg-slate-200">
            Tarifs
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Tarifs simples et transparents
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choisissez le plan parfait pour protéger votre vélo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-xl border-2 transition-all ${
                tier.popular
                  ? "border-teal-500 bg-teal-50/30 ring-2 ring-teal-200 scale-105 shadow-xl"
                  : "border-slate-200 bg-white hover:border-teal-300 hover:shadow-lg"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-teal-500 text-white px-4 py-1 text-sm font-semibold">
                    Le Plus Populaire
                  </Badge>
                </div>
              )}

              <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
              <p className="text-slate-600 mb-6 text-sm">{tier.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">{tier.price}</span>
                {tier.currency && <span className="text-slate-600 ml-2 text-lg">{tier.currency}</span>}
                {tier.period && <span className="text-slate-500 ml-2 text-sm">/{tier.period}</span>}
              </div>

              <Link href="/dashboard">
                <Button
                  className={`w-full mb-8 ${
                    tier.popular
                      ? "bg-teal-500 text-white hover:bg-teal-600"
                      : "bg-white border-2 border-teal-500 text-teal-600 hover:bg-teal-50"
                  }`}
                  variant={tier.popular ? "default" : "outline"}
                >
                  Commencer
                </Button>
              </Link>

              <ul className="space-y-4">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm">{feature}</span>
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
