"use client"

import { useState } from "react"
import Image from "next/image"
import { 
  FileText, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Car, 
  Camera,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  ArrowLeft
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { vehicleYears, vehicleMakes } from "@/lib/vehicle-data"

type Step = 1 | 2 | 3

interface FormData {
  // Contact Info
  fullName: string
  phone: string
  email: string
  address: string
  // Vehicle Info
  year: string
  make: string
  model: string
  // Issue Info
  issueDescription: string
  preferredContact: "phone" | "email" | "text"
}

export default function QuotePage() {
  const [step, setStep] = useState<Step>(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    year: "",
    make: "",
    model: "",
    issueDescription: "",
    preferredContact: "phone",
  })

  const selectedMake = vehicleMakes.find(m => m.name === formData.make)
  const availableModels = selectedMake?.models || []

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value }
      // Reset model when make changes
      if (field === "make") {
        newData.model = ""
      }
      return newData
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
  }

  const canProceedStep1 = formData.fullName && formData.phone && formData.email && formData.address
  const canProceedStep2 = formData.year && formData.make && formData.model
  const canSubmit = canProceedStep1 && canProceedStep2 && formData.issueDescription

  if (isSubmitted) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Quote Request Received!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you, {formData.fullName}! We&apos;ve received your quote request for your {formData.year} {formData.make} {formData.model}. We&apos;ll contact you via {formData.preferredContact} within 1-2 business hours.
            </p>
            <div className="p-6 rounded-2xl bg-card border border-border text-left">
              <h3 className="font-semibold text-foreground mb-4">What happens next?</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">1</span>
                  <span>Our team will review your request and prepare a detailed estimate.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">2</span>
                  <span>We&apos;ll contact you to discuss the details and answer any questions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">3</span>
                  <span>Once approved, we&apos;ll schedule your mobile service at a convenient time.</span>
                </li>
              </ul>
            </div>
            <div className="mt-8">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href="/">Return to Homepage</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-secondary">
        <div className="absolute inset-0">
          <Image
            src="/images/diagnostics.jpg"
            alt="Automotive diagnostics"
            fill
            className="object-cover opacity-10"
          />
        </div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Free Quote
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Request Your Quote
            </h1>
            <p className="text-xl text-primary font-medium italic mb-4">
              Get Your Ride Thumpin&apos; Again.
            </p>
            <p className="text-muted-foreground">
              Tell us about your vehicle and the issue you&apos;re experiencing. We&apos;ll provide a detailed estimate within 1-2 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              {[
                { num: 1, label: "Contact Info" },
                { num: 2, label: "Vehicle Info" },
                { num: 3, label: "Issue Details" },
              ].map((s, index) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                        step >= s.num
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {step > s.num ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <span className="font-semibold">{s.num}</span>
                      )}
                    </div>
                    <span className={`mt-2 text-sm font-medium ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>
                      {s.label}
                    </span>
                  </div>
                  {index < 2 && (
                    <div className={`flex-1 h-0.5 mx-4 ${step > s.num ? "bg-primary" : "bg-border"}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: Contact Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <User className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Contact Information</h2>
                    </div>

                    <div className="grid gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => updateField("fullName", e.target.value)}
                            placeholder="John Smith"
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone Number <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => updateField("phone", e.target.value)}
                              placeholder="(316) 555-1234"
                              className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                              required
                            />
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
                              onChange={(e) => updateField("email", e.target.value)}
                              placeholder="john@example.com"
                              className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Service Location / Address <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
                          <textarea
                            value={formData.address}
                            onChange={(e) => updateField("address", e.target.value)}
                            placeholder="123 Main St, Wichita, KS 67201"
                            rows={2}
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={!canProceedStep1}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Vehicle Information */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <Car className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Vehicle Information</h2>
                    </div>

                    <div className="grid gap-6">
                      <div className="grid sm:grid-cols-3 gap-6">
                        {/* Year */}
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Year <span className="text-primary">*</span>
                          </label>
                          <select
                            value={formData.year}
                            onChange={(e) => updateField("year", e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                            required
                          >
                            <option value="">Select Year</option>
                            {vehicleYears.map((year) => (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Make */}
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Make <span className="text-primary">*</span>
                          </label>
                          <select
                            value={formData.make}
                            onChange={(e) => updateField("make", e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                            required
                          >
                            <option value="">Select Make</option>
                            {vehicleMakes.map((make) => (
                              <option key={make.name} value={make.name}>
                                {make.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Model */}
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Model <span className="text-primary">*</span>
                          </label>
                          <select
                            value={formData.model}
                            onChange={(e) => updateField("model", e.target.value)}
                            disabled={!formData.make}
                            className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer disabled:opacity-50"
                            required
                          >
                            <option value="">Select Model</option>
                            {availableModels.map((model) => (
                              <option key={model} value={model}>
                                {model}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {formData.year && formData.make && formData.model && (
                        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                          <p className="text-sm text-foreground">
                            <span className="font-medium">Selected Vehicle:</span>{" "}
                            {formData.year} {formData.make} {formData.model}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="border-border hover:bg-secondary h-12 px-8"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={!canProceedStep2}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Issue Details */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Issue Details</h2>
                    </div>

                    <div className="grid gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Describe the Issue <span className="text-primary">*</span>
                        </label>
                        <textarea
                          value={formData.issueDescription}
                          onChange={(e) => updateField("issueDescription", e.target.value)}
                          placeholder="Please describe the problem you're experiencing with your vehicle. Include any warning lights, sounds, or symptoms you've noticed."
                          rows={5}
                          className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Upload Photos (Optional)
                        </label>
                        <div className="flex items-center justify-center w-full h-32 rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer bg-input">
                          <div className="text-center">
                            <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              PNG, JPG up to 10MB
                            </p>
                          </div>
                          <input type="file" className="hidden" accept="image/*" multiple />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-3">
                          Preferred Contact Method
                        </label>
                        <div className="flex flex-wrap gap-4">
                          {[
                            { value: "phone", label: "Phone Call" },
                            { value: "email", label: "Email" },
                            { value: "text", label: "Text Message" },
                          ].map((option) => (
                            <label
                              key={option.value}
                              className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-colors ${
                                formData.preferredContact === option.value
                                  ? "border-primary bg-primary/10"
                                  : "border-border hover:border-primary/30"
                              }`}
                            >
                              <input
                                type="radio"
                                name="preferredContact"
                                value={option.value}
                                checked={formData.preferredContact === option.value}
                                onChange={(e) => updateField("preferredContact", e.target.value as "phone" | "email" | "text")}
                                className="sr-only"
                              />
                              <div
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  formData.preferredContact === option.value
                                    ? "border-primary"
                                    : "border-muted-foreground"
                                }`}
                              >
                                {formData.preferredContact === option.value && (
                                  <div className="w-2 h-2 rounded-full bg-primary" />
                                )}
                              </div>
                              <span className="text-sm text-foreground">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="p-6 rounded-2xl bg-secondary/50 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">Quote Summary</h3>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Name:</span>
                        <span className="ml-2 text-foreground">{formData.fullName}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Phone:</span>
                        <span className="ml-2 text-foreground">{formData.phone}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Vehicle:</span>
                        <span className="ml-2 text-foreground">
                          {formData.year} {formData.make} {formData.model}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Contact via:</span>
                        <span className="ml-2 text-foreground capitalize">{formData.preferredContact}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      onClick={() => setStep(2)}
                      variant="outline"
                      className="border-border hover:bg-secondary h-12 px-8"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={!canSubmit}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-base"
                    >
                      <FileText className="w-5 h-5 mr-2" />
                      Request My Quote
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
