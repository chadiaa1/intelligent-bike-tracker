export default function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-5xl font-bold mb-2">$0</p>
            <p className="text-primary-foreground/80">Hidden Fees</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">92%</p>
            <p className="text-primary-foreground/80">Cost Savings vs Theft Loss</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">180</p>
            <p className="text-primary-foreground/80">Countries Supported</p>
          </div>
          <div>
            <p className="text-5xl font-bold mb-2">30</p>
            <p className="text-primary-foreground/80">Day Money Back Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  )
}
