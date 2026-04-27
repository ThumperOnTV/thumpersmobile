import Link from "next/link"
import { 
  Gauge, 
  Disc, 
  Settings, 
  Droplet, 
  Zap, 
  Wrench, 
  Battery, 
  Thermometer,
  ArrowRight
} from "lucide-react"

const services = [
  {
    icon: Gauge,
    title: "Diagnostics",
    description: "Computer diagnostics & engine codes",
  },
  {
    icon: Disc,
    title: "Brake Repair",
    description: "Pads, rotors, and brake systems",
  },
  {
    icon: Settings,
    title: "Engine Repair",
    description: "Complete engine services",
  },
  {
    icon: Droplet,
    title: "Oil Changes",
    description: "Full synthetic & conventional",
  },
  {
    icon: Zap,
    title: "Electrical",
    description: "Wiring, alternators & starters",
  },
  {
    icon: Wrench,
    title: "Tune-Ups",
    description: "Spark plugs & maintenance",
  },
  {
    icon: Battery,
    title: "Battery Service",
    description: "Testing & replacement",
  },
  {
    icon: Thermometer,
    title: "A/C Service",
    description: "Diagnostics & recharge",
  },
]

export function QuickServices() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Professional Auto Repair Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From routine maintenance to complex repairs, we bring professional auto service directly to your location.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* View All Services Link */}
        <div className="flex justify-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
