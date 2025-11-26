import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent text-accent-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-96 h-96 bg-accent-foreground rounded-full blur-3xl top-1/2 left-1/4 -translate-y-1/2" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">Your Bike Deserves Better</h2>
        <p className="text-xl mb-8 opacity-90 text-pretty max-w-2xl mx-auto">
          Join thousands of cyclists who trust BikeGuard to protect their most valuable possession. Start your free
          trial today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-background text-accent hover:bg-background/90 text-base">
            Start Your Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base border-accent-foreground/30 hover:bg-accent-foreground/10 bg-transparent"
          >
            Schedule Demo
          </Button>
        </div>

        <p className="mt-8 text-sm opacity-75">No credit card required. 30-day free trial with full access.</p>
      </div>
    </section>
  )
}
