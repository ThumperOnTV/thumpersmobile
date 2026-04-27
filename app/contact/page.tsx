"use client"

import { useState } from "react"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  AlertTriangle,
  CheckCircle,
  User,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-primary font-medium italic mb-4">
              Get Your Ride Thumpin&apos; Again.
            </p>
            <p className="text-muted-foreground">
              Have questions or need assistance? We&apos;re here to help. Reach out to us and we&apos;ll respond as quickly as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-primary py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <AlertTriangle className="w-6 h-6 text-primary-foreground" />
            <p className="text-primary-foreground font-medium">
              Need fast help? Call now for quicker response:{" "}
              <a href="tel:+13165551234" className="underline hover:no-underline">
                (316) 555-1234
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Phone */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Phone</h3>
                    <p className="text-sm text-muted-foreground">Call us anytime</p>
                  </div>
                </div>
                <a
                  href="tel:+13165551234"
                  className="text-xl font-semibold text-primary hover:underline"
                >
                  (316) 555-1234
                </a>
              </div>

              {/* Email */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <p className="text-sm text-muted-foreground">Send us an email</p>
                  </div>
                </div>
                <a
                  href="mailto:info@thumpers.com"
                  className="text-lg font-medium text-primary hover:underline"
                >
                  info@thumpers.com
                </a>
              </div>

              {/* Business Hours */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Business Hours</h3>
                    <p className="text-sm text-muted-foreground">When we&apos;re available</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium text-foreground">7:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium text-foreground">8:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-foreground">Emergency Only</span>
                  </div>
                </div>
              </div>

              {/* Service Area */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Service Area</h3>
                    <p className="text-sm text-muted-foreground">Where we operate</p>
                  </div>
                </div>
                <p className="text-foreground">
                  Wichita, KS & Surrounding Areas
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Including Andover, Derby, Haysville, Goddard, Maize, Park City, and more.
                </p>
              </div>

              {/* Emergency Services */}
              <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Emergency Services</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Stranded or need urgent help? We offer emergency roadside assistance and repairs.
                </p>
                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <a href="tel:+13165551234" className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Emergency Line
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="p-8 rounded-2xl bg-card border border-border">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">
                      Message Sent!
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. We&apos;ll get back to you within 1-2 business hours.
                    </p>
                    <Button
                      onClick={() => {
                        setIsSubmitted(false)
                        setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
                      }}
                      variant="outline"
                      className="border-border hover:bg-secondary"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-muted-foreground mb-8">
                      Fill out the form below and we&apos;ll get back to you as soon as possible.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Your Name <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                              type="text"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="John Smith"
                              className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              placeholder="(316) 555-1234"
                              className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Subject <span className="text-primary">*</span>
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="quote">Quote Request</option>
                          <option value="service">Service Question</option>
                          <option value="scheduling">Scheduling</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Message <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
                          <textarea
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="How can we help you?"
                            rows={5}
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-base"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Our Service Area
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We proudly serve Wichita, Kansas and all surrounding communities. As a mobile service, we come directly to your location.
            </p>
          </div>

          <div className="aspect-[16/9] max-h-[500px] rounded-2xl bg-secondary/50 border border-border flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/80 to-secondary" />
              
              {/* Center Pin */}
              <div className="relative flex flex-col items-center">
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground shadow-xl">
                  <MapPin className="w-10 h-10" />
                </div>
                <div className="mt-4 px-6 py-3 rounded-xl bg-card border border-border shadow-lg">
                  <p className="font-semibold text-foreground">Wichita, KS</p>
                  <p className="text-sm text-muted-foreground">25+ Mile Service Radius</p>
                </div>
              </div>

              {/* Service Area Ring */}
              <div className="absolute inset-16 rounded-full border-2 border-dashed border-primary/30" />
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t see your area? Give us a call at{" "}
            <a href="tel:+13165551234" className="text-primary hover:underline">
              (316) 555-1234
            </a>{" "}
            - we may still be able to help!
          </p>
        </div>
      </section>
    </>
  )
}
