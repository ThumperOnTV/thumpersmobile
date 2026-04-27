import Image from "next/image"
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
  Car,
  Search,
  CircleDot,
  ArrowRight,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Gauge,
    title: "Diagnostics",
    description: "Comprehensive computer diagnostics using professional-grade equipment. We'll identify check engine lights, performance issues, and hidden problems with precision. Our advanced scanners work on all makes and models, providing detailed reports and accurate solutions.",
    features: ["Check Engine Light Diagnosis", "Performance Analysis", "Computer System Scans", "Error Code Reading"],
  },
  {
    icon: Disc,
    title: "Brake Repair",
    description: "Complete brake system services from pads and rotors to calipers and lines. We use quality parts that meet or exceed OEM specifications. Don't compromise on safety—let us ensure your brakes perform flawlessly when you need them most.",
    features: ["Brake Pad Replacement", "Rotor Resurfacing/Replacement", "Brake Fluid Service", "Caliper Repair"],
  },
  {
    icon: Settings,
    title: "Engine Repair",
    description: "From minor repairs to major overhauls, our certified technicians have the expertise to handle complex engine work. We diagnose and repair timing issues, oil leaks, gasket failures, and more with precision and care.",
    features: ["Engine Rebuilds", "Timing Belt/Chain Service", "Gasket Replacement", "Oil Leak Repair"],
  },
  {
    icon: Droplet,
    title: "Oil Changes",
    description: "Keep your engine running smoothly with regular oil changes using premium synthetic and conventional oils. We also perform multi-point inspections to catch potential issues before they become costly repairs.",
    features: ["Full Synthetic Oil", "Conventional Oil", "Filter Replacement", "Multi-Point Inspection"],
  },
  {
    icon: Zap,
    title: "Electrical Work",
    description: "Modern vehicles rely heavily on electrical systems. We diagnose and repair wiring issues, sensor problems, lighting malfunctions, and electronic component failures with professional testing equipment.",
    features: ["Wiring Repair", "Sensor Replacement", "Lighting Systems", "Electronic Diagnostics"],
  },
  {
    icon: CircleDot,
    title: "Suspension",
    description: "Restore your vehicle's ride quality and handling with suspension repairs. From worn shocks and struts to ball joints and control arms, we'll get your vehicle riding smooth and handling safely again.",
    features: ["Shocks & Struts", "Ball Joints", "Control Arms", "Alignment Prep"],
  },
  {
    icon: Wrench,
    title: "Tune-Ups",
    description: "Maximize your vehicle's performance and fuel efficiency with comprehensive tune-up services. We replace spark plugs, filters, and fluids while inspecting key components to keep everything running optimally.",
    features: ["Spark Plug Replacement", "Air Filter Service", "Fuel System Cleaning", "Fluid Top-Offs"],
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    description: "Don't get stranded with a dead battery. We test your battery's health and charging system, providing quality replacements when needed. Fast installation at your location with proper disposal of old batteries.",
    features: ["Battery Testing", "New Battery Installation", "Terminal Cleaning", "Charging System Check"],
  },
  {
    icon: Zap,
    title: "Alternator / Starter Repair",
    description: "If your car won't start or your battery keeps dying, the alternator or starter may be the culprit. We diagnose and replace these critical components quickly to get you back on the road.",
    features: ["Alternator Replacement", "Starter Motor Repair", "Charging System Diagnosis", "Belt Inspection"],
  },
  {
    icon: Thermometer,
    title: "A/C Diagnostics",
    description: "Stay comfortable in Kansas summers with properly functioning air conditioning. We diagnose A/C issues, check for leaks, and recharge systems to restore cooling performance.",
    features: ["Leak Detection", "System Recharge", "Compressor Check", "Performance Testing"],
  },
  {
    icon: Search,
    title: "Pre-Purchase Inspections",
    description: "Buying a used car? Let us inspect it first. Our comprehensive pre-purchase inspections cover mechanical, electrical, and safety systems to help you make an informed decision and avoid costly surprises.",
    features: ["Full Vehicle Inspection", "Written Report", "Safety Check", "Value Assessment"],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-secondary">
        <div className="absolute inset-0">
          <Image
            src="/images/engine-work.jpg"
            alt="Professional engine repair"
            fill
            className="object-cover opacity-10"
          />
        </div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Professional Mobile Auto Repair Services
            </h1>
            <p className="text-xl text-primary font-medium italic mb-4">
              Get Your Ride Thumpin&apos; Again.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From routine maintenance to complex repairs, we bring dealership-quality service directly to your location in Wichita and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-8 items-center p-8 rounded-2xl bg-background border border-border ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-4 py-2 rounded-full bg-secondary text-sm text-secondary-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`flex justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="relative w-full max-w-md aspect-video rounded-xl bg-secondary/50 border border-border flex items-center justify-center">
                    <service.icon className="w-20 h-20 text-primary/20" />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Types */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              All Makes & Models
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              We Service All Vehicle Types
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              From domestic trucks to imported luxury vehicles, our technicians have the training and equipment to work on any make or model.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Domestic Vehicles", desc: "Ford, Chevy, Dodge" },
              { label: "Import Vehicles", desc: "Toyota, Honda, Nissan" },
              { label: "European Makes", desc: "BMW, Mercedes, Audi" },
              { label: "Trucks & SUVs", desc: "All sizes & models" },
              { label: "Diesel Engines", desc: "Light & heavy duty" },
              { label: "Hybrid Vehicles", desc: "All major brands" },
              { label: "Fleet Vehicles", desc: "Commercial service" },
              { label: "Work Vans", desc: "Service & delivery" },
            ].map((type) => (
              <div
                key={type.label}
                className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary/30 transition-colors"
              >
                <Car className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-1">{type.label}</h3>
                <p className="text-sm text-muted-foreground">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Need a Service Not Listed?
              </h2>
              <p className="text-muted-foreground">
                Contact us to discuss your specific needs. We&apos;re here to help!
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8">
                <Link href="/quote" className="flex items-center gap-2">
                  Get a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border hover:bg-secondary h-14 px-8">
                <a href="tel:+13165551234" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
