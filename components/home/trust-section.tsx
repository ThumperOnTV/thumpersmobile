import { Award, Wrench, Clock, Truck } from "lucide-react"

const trustItems = [
  {
    icon: Truck,
    title: "Mobile Service",
    description: "We come to you, wherever you are",
  },
  {
    icon: Award,
    title: "Quality Work",
    description: "Professional repairs you can count on",
  },
  {
    icon: Wrench,
    title: "All Makes & Models",
    description: "From domestic to import, we service them all",
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Quick turnaround when you need it most",
  },
]

export function TrustSection() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-4">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
