import { Star } from "lucide-react"

const testimonials = [
  {
    author: "Sarah Chen",
    role: "Urban Commuter",
    content: "BikeGuard literally saved my $2000 bike. I got an alert before the thief even got away!",
    rating: 5,
  },
  {
    author: "Marcus Johnson",
    role: "Bike Shop Owner",
    content: "Managing a fleet of rental bikes is now worry-free. The BikeGuard system is incredible.",
    rating: 5,
  },
  {
    author: "Emma Rodriguez",
    role: "Cycling Enthusiast",
    content: "I love the real-time tracking and the app is super intuitive. Worth every penny.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Trusted by Cyclists Everywhere
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="p-8 rounded-xl border border-border/40 bg-background hover:border-accent/40 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground mb-6 text-pretty">{testimonial.content}</p>

              <div>
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-muted-foreground text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
