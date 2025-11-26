"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface HeroProps {
  scrollY: number
}

export default function Hero({ scrollY }: HeroProps) {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-block mb-6">
              <span className="text-accent font-semibold text-sm">Smart Bike Protection</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
              Never Lose Your Bike Again
            </h1>

            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Real-time GPS tracking, AI-powered theft detection, and instant alerts. Protect what you love with
              BikeGuard's intelligent anti-theft system.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent">
                Watch Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="mt-12 flex gap-8">
              <div>
                <p className="text-2xl font-bold text-foreground">500K+</p>
                <p className="text-muted-foreground">Bikes Protected</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">99.9%</p>
                <p className="text-muted-foreground">Recovery Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">24/7</p>
                <p className="text-muted-foreground">Monitoring</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="relative z-10 rounded-2xl overflow-hidden border border-border/40"
              style={{
                transform: `translateY(${scrollY * 0.05}px)`,
              }}
            >
              <img src="/bike-tracker-app-interface-dashboard.jpg" alt="BikeGuard App Interface" className="w-full h-auto" />
            </div>

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-transparent blur-3xl -z-10" />
          </div>
        </div>
      </div>

      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl -z-20" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-20" />
    </section>
  )
}
