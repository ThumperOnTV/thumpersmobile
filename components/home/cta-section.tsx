import Link from "next/link"
import { Phone, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-card to-card border border-primary/20 p-12 lg:p-16">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Get Your Vehicle Serviced?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Skip the hassle of traditional auto shops. Schedule your mobile service today and we&apos;ll bring expert auto care directly to you.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8">
                  <Link href="/schedule" className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Schedule Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border hover:bg-secondary h-14 px-8">
                  <a href="tel:+13165551234" className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Call (316) 555-1234
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-background border border-border rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Quick Contact
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Call Us</div>
                    <a href="tel:+13165551234" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                      (316) 555-1234
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Hours</div>
                    <div className="text-foreground font-medium">
                      Mon-Fri: 7AM-6PM
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-6 text-center">
                Emergency services available on weekends
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
