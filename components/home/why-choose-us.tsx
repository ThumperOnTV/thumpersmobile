import Image from "next/image"
import { MapPin, Clock, Shield, Award, Truck, CreditCard } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "We Come to You",
    description: "No towing required. We bring our fully-equipped mobile shop directly to your home, office, or wherever your vehicle is located.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Early morning, evening, or weekend appointments available. We work around your busy schedule for maximum convenience.",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your complete peace of mind. Professional service you can trust.",
  },
  {
    icon: Award,
    title: "Certified Technicians",
    description: "Our ASE-certified mechanics bring years of dealership experience to deliver expert-level repairs.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    description: "Honest, upfront pricing with no hidden fees. We provide detailed estimates before starting any work.",
  },
  {
    icon: MapPin,
    title: "Local Experts",
    description: "Proudly serving Wichita and surrounding communities. We know our neighbors and their vehicles.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/mobile-service.jpg"
                alt="Mobile mechanic service van"
                fill
                className="object-cover"
              />
            </div>

          </div>

          {/* Content Side */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              The Smarter Way to Get Your Vehicle Serviced
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Skip the hassle of waiting at a repair shop. Our mobile mechanic service brings professional auto care directly to you, saving you time and money while delivering dealership-quality results.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
