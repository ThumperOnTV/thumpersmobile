import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Michael Thompson",
    location: "Wichita, KS",
    rating: 5,
    text: "Absolutely incredible service! They came to my office parking lot and fixed my brake issues while I worked. Professional, honest, and fairly priced. I won't go anywhere else for car repairs.",
    vehicle: "2019 Ford F-150",
  },
  {
    name: "Sarah Mitchell",
    location: "Derby, KS",
    rating: 5,
    text: "As a busy mom, I don't have time to sit at a repair shop. Thumper's came to my house and had my car running perfectly in no time. The convenience is unbeatable!",
    vehicle: "2021 Honda CR-V",
  },
  {
    name: "James Rodriguez",
    location: "Andover, KS",
    rating: 5,
    text: "I was skeptical about mobile mechanics, but these guys changed my mind. They diagnosed an issue two other shops missed and saved me hundreds on unnecessary repairs.",
    vehicle: "2018 Chevrolet Silverado",
  },
  {
    name: "Patricia Coleman",
    location: "Haysville, KS",
    rating: 5,
    text: "Emergency service on a Sunday! My car broke down and they were there within an hour. Got me back on the road and even followed up the next day to make sure everything was running smoothly.",
    vehicle: "2020 Toyota Camry",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say about our mobile mechanic services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-background border border-border"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary/10">
                <Quote className="w-12 h-12" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground text-right">
                  {testimonial.vehicle}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-16 pt-16 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">5-Star Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">4.9</div>
              <div className="text-sm text-muted-foreground">Google Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">5K+</div>
              <div className="text-sm text-muted-foreground">Vehicles Serviced</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
