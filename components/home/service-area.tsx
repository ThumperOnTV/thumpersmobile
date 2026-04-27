import { MapPin, CheckCircle } from "lucide-react"

const serviceAreas = [
  "Wichita",
  "Andover",
  "Derby",
  "Haysville",
  "Goddard",
  "Maize",
  "Park City",
  "Bel Aire",
  "Valley Center",
  "Clearwater",
  "Mulvane",
  "Augusta",
  "Newton",
  "El Dorado",
  "Kechi",
  "Rose Hill",
]

export function ServiceArea() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Service Area
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Serving Wichita & Surrounding Communities
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We proudly bring our mobile mechanic services to Wichita, Kansas and all surrounding areas. No matter where you are in the greater Wichita metro, we&apos;ll come to you.
            </p>

            {/* Areas Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {serviceAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 text-sm text-foreground"
                >
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              Don&apos;t see your area listed? Give us a call! We may still be able to service your location.
            </p>
          </div>

          {/* Map Visual */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-card border border-border p-8 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Map Background */}
                <div className="absolute inset-0 rounded-xl bg-secondary/50" />
                
                {/* Center Pin - Wichita */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div className="mt-3 px-4 py-2 rounded-lg bg-card border border-border shadow-lg">
                    <span className="font-semibold text-foreground">Wichita, KS</span>
                  </div>
                </div>

                {/* Service Area Ring */}
                <div className="absolute inset-8 rounded-full border-2 border-dashed border-primary/30" />
                <div className="absolute inset-16 rounded-full border-2 border-dashed border-primary/20" />

                {/* Area Labels */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-medium">
                  Park City
                </div>
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-medium">
                  Derby
                </div>
                <div className="absolute top-1/2 left-8 -translate-y-1/2 text-xs text-muted-foreground font-medium">
                  Goddard
                </div>
                <div className="absolute top-1/2 right-8 -translate-y-1/2 text-xs text-muted-foreground font-medium">
                  Andover
                </div>

                {/* Corner Labels */}
                <div className="absolute top-16 left-16 text-xs text-muted-foreground font-medium">
                  Maize
                </div>
                <div className="absolute top-16 right-16 text-xs text-muted-foreground font-medium">
                  Bel Aire
                </div>
                <div className="absolute bottom-16 left-16 text-xs text-muted-foreground font-medium">
                  Haysville
                </div>
                <div className="absolute bottom-16 right-16 text-xs text-muted-foreground font-medium">
                  Augusta
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground shadow-lg">
              <span className="font-semibold">25+ Mile Radius</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
