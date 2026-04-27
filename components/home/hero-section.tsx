import Image from "next/image"
import Link from "next/link"
import { Phone, Calendar, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mechanic.jpg"
          alt="Professional mobile mechanic working on a vehicle"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/95 to-background" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <Image
              src="/images/logo.png"
              alt="Thumper's Torque & Tune"
              width={320}
              height={160}
              className="h-40 md:h-52 w-auto"
              priority
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Serving Wichita, KS & Surrounding Areas</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight mb-4">
            Mobile Mechanic Services{" "}
            <span className="text-primary">You Can Trust</span>
          </h1>

          {/* Slogan */}
          <p className="text-xl md:text-2xl font-medium text-primary mb-4 italic">
            Get Your Ride Thumpin&apos; Again.
          </p>

          {/* Subheadline */}
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Professional mobile auto repair, diagnostics, and maintenance. We bring the shop to you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-base shadow-lg">
              <Link href="/quote" className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Get a Quote
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-14 px-8 text-base">
              <Link href="/schedule" className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Schedule Service
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-14 px-8 text-base border border-border">
              <a href="tel:+13165551234" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>


        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
