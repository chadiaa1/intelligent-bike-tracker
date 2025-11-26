const steps = [
  {
    number: "01",
    title: "Install BikeGuard",
    description: "Securely attach the compact tracker to your bike frame in seconds.",
  },
  {
    number: "02",
    title: "Download the App",
    description: "Set up your account and connect via Bluetooth or WiFi.",
  },
  {
    number: "03",
    title: "Start Protecting",
    description: "Activate monitoring and get instant alerts for your bike.",
  },
  {
    number: "04",
    title: "Rest Easy",
    description: "Ride with confidence knowing your bike is protected 24/7.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Get Started in Minutes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Simple setup, powerful protection. Here&apos;s how to get your bike protected.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="flex flex-col">
                <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-accent">{step.number}</span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-3 w-6 h-0.5 bg-gradient-to-r from-accent to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
