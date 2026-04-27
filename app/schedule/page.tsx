"use client"

import { useState } from "react"
import Image from "next/image"
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Wrench,
  User,
  Phone,
  Mail,
  MapPin,
  Car,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { vehicleYears, vehicleMakes } from "@/lib/vehicle-data"
import { format, addDays, startOfWeek, addWeeks, isSameDay, isBefore, startOfDay } from "date-fns"

const services = [
  { id: "diagnostics", name: "Diagnostics", duration: "30-60 min" },
  { id: "brake-repair", name: "Brake Repair", duration: "1-2 hours" },
  { id: "oil-change", name: "Oil Change", duration: "30-45 min" },
  { id: "engine-repair", name: "Engine Repair", duration: "2-4 hours" },
  { id: "electrical", name: "Electrical Work", duration: "1-3 hours" },
  { id: "tune-up", name: "Tune-Up", duration: "1-2 hours" },
  { id: "battery", name: "Battery Service", duration: "30 min" },
  { id: "ac-service", name: "A/C Service", duration: "1-2 hours" },
  { id: "suspension", name: "Suspension Work", duration: "2-3 hours" },
  { id: "inspection", name: "Pre-Purchase Inspection", duration: "1-2 hours" },
  { id: "alternator-starter", name: "Alternator/Starter", duration: "1-2 hours" },
  { id: "other", name: "Other Service", duration: "Varies" },
]

const timeSlots = [
  "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
]

const saturdaySlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", 
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"
]

type Step = 1 | 2 | 3 | 4 | 5

interface FormData {
  service: string
  year: string
  make: string
  model: string
  date: Date | null
  time: string
  fullName: string
  phone: string
  email: string
  address: string
  notes: string
}

export default function SchedulePage() {
  const [step, setStep] = useState<Step>(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 0 }))
  const [formData, setFormData] = useState<FormData>({
    service: "",
    year: "",
    make: "",
    model: "",
    date: null,
    time: "",
    fullName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  })

  const today = startOfDay(new Date())

  // Generate week days
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i))

  const selectedService = services.find(s => s.id === formData.service)
  const selectedMake = vehicleMakes.find(m => m.name === formData.make)
  const availableModels = selectedMake?.models || []
  const isSaturday = formData.date ? format(formData.date, "EEEE") === "Saturday" : false
  const availableSlots = isSaturday ? saturdaySlots : timeSlots

  const canProceedStep1 = formData.service
  const canProceedStep2 = formData.year && formData.make && formData.model
  const canProceedStep3 = formData.date && formData.time
  const canProceedStep4 = formData.fullName && formData.phone && formData.email && formData.address
  const canSubmit = canProceedStep1 && canProceedStep2 && canProceedStep3 && canProceedStep4

  const updateField = (field: keyof FormData, value: string | Date | null) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value }
      // Reset model when make changes
      if (field === "make") {
        newData.model = ""
      }
      // Reset time when date changes
      if (field === "date") {
        newData.time = ""
      }
      return newData
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  const isDateSelectable = (date: Date) => {
    // Can't select past dates or Sundays
    return !isBefore(date, today) && format(date, "EEEE") !== "Sunday"
  }

  if (isSubmitted) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Appointment Confirmed!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you, {formData.fullName}! Your appointment has been scheduled.
            </p>

            <div className="p-6 rounded-2xl bg-card border border-border text-left mb-8">
              <h3 className="font-semibold text-foreground mb-4">Appointment Details</h3>
              <div className="grid gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Service:</span>
                    <p className="font-medium text-foreground">{selectedService?.name}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Vehicle:</span>
                    <p className="font-medium text-foreground">{formData.year} {formData.make} {formData.model}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarIcon className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Date:</span>
                    <p className="font-medium text-foreground">
                      {formData.date ? format(formData.date, "EEEE, MMMM d, yyyy") : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Time:</span>
                    <p className="font-medium text-foreground">{formData.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <p className="font-medium text-foreground">{formData.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-left mb-8">
              <p className="text-sm text-foreground">
                <span className="font-medium">What to expect:</span> Our technician will arrive at your location at the scheduled time. Please ensure the vehicle is accessible and you&apos;re available to discuss the service.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href="/">Return to Homepage</a>
              </Button>
              <Button asChild variant="outline" className="border-border hover:bg-secondary">
                <a href="tel:+13165551234">Call (316) 555-1234</a>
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
      <section className="relative pt-32 pb-16 bg-secondary overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/tools.jpg"
            alt="Professional automotive tools"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
              Schedule Service
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Book Your Appointment
            </h1>
            <p className="text-xl text-primary font-medium italic mb-4">
              Get Your Ride Thumpin&apos; Again.
            </p>
            <p className="text-muted-foreground">
              Schedule your mobile mechanic service at a time that works for you. We&apos;ll come to your location.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              {[
                { num: 1, label: "Service" },
                { num: 2, label: "Vehicle" },
                { num: 3, label: "Date & Time" },
                { num: 4, label: "Your Info" },
                { num: 5, label: "Confirm" },
              ].map((s, index) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                        step >= s.num
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {step > s.num ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span className="font-semibold text-sm">{s.num}</span>
                      )}
                    </div>
                    <span className={`mt-2 text-xs font-medium hidden sm:block ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>
                      {s.label}
                    </span>
                  </div>
                  {index < 4 && (
                    <div className={`flex-1 h-0.5 mx-2 ${step > s.num ? "bg-primary" : "bg-border"}`} />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Select Service */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <Wrench className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Select a Service</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {services.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => updateField("service", service.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            formData.service === service.id
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/30 bg-background"
                          }`}
                        >
                          <div className="font-medium text-foreground">{service.name}</div>
                          <div className="text-sm text-muted-foreground mt-1">{service.duration}</div>
                        </button>
                      ))}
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

              {/* Step 3: Select Date & Time */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <CalendarIcon className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Select Date & Time</h2>
                    </div>

                    {/* Calendar */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-foreground">
                          {format(currentWeekStart, "MMMM yyyy")}
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, -1))}
                            className="p-2 rounded-lg hover:bg-secondary transition-colors"
                          >
                            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, 1))}
                            className="p-2 rounded-lg hover:bg-secondary transition-colors"
                          >
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-2">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                          <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                            {day}
                          </div>
                        ))}
                        {weekDays.map((date) => {
                          const selectable = isDateSelectable(date)
                          const selected = formData.date && isSameDay(date, formData.date)
                          
                          return (
                            <button
                              key={date.toISOString()}
                              type="button"
                              onClick={() => selectable && updateField("date", date)}
                              disabled={!selectable}
                              className={`p-3 rounded-xl text-center transition-all ${
                                selected
                                  ? "bg-primary text-primary-foreground"
                                  : selectable
                                  ? "hover:bg-secondary text-foreground"
                                  : "text-muted-foreground/50 cursor-not-allowed"
                              }`}
                            >
                              <div className="text-lg font-medium">{format(date, "d")}</div>
                              <div className="text-xs mt-1">{format(date, "EEE")}</div>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Time Slots */}
                    {formData.date && (
                      <div>
                        <h3 className="font-medium text-foreground mb-4">
                          Available Times for {format(formData.date, "EEEE, MMMM d")}
                        </h3>
                        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                          {availableSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => updateField("time", time)}
                              className={`p-3 rounded-xl border text-center transition-all ${
                                formData.time === time
                                  ? "border-primary bg-primary/10 text-foreground"
                                  : "border-border hover:border-primary/30 text-muted-foreground"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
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
                      type="button"
                      onClick={() => setStep(4)}
                      disabled={!canProceedStep3}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Your Information */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <User className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Your Information</h2>
                    </div>

                    <div className="grid gap-6">
                      <div className="grid sm:grid-cols-2 gap-6">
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

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Service Location <span className="text-primary">*</span>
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

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          value={formData.notes}
                          onChange={(e) => updateField("notes", e.target.value)}
                          placeholder="Any special instructions or details about the issue..."
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      onClick={() => setStep(3)}
                      variant="outline"
                      className="border-border hover:bg-secondary h-12 px-8"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setStep(5)}
                      disabled={!canProceedStep4}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 5: Confirm */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="p-8 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Confirm Your Appointment</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Appointment Details */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-foreground">Appointment Details</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <Wrench className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Service</div>
                              <div className="font-medium text-foreground">{selectedService?.name}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <Car className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Vehicle</div>
                              <div className="font-medium text-foreground">{formData.year} {formData.make} {formData.model}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <CalendarIcon className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Date</div>
                              <div className="font-medium text-foreground">
                                {formData.date ? format(formData.date, "EEEE, MMMM d, yyyy") : ""}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <Clock className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Time</div>
                              <div className="font-medium text-foreground">{formData.time}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-foreground">Your Information</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <User className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Name</div>
                              <div className="font-medium text-foreground">{formData.fullName}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <Phone className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Phone</div>
                              <div className="font-medium text-foreground">{formData.phone}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                            <MapPin className="w-5 h-5 text-primary" />
                            <div>
                              <div className="text-sm text-muted-foreground">Location</div>
                              <div className="font-medium text-foreground">{formData.address}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {formData.notes && (
                      <div className="mt-6 p-4 rounded-xl bg-background border border-border">
                        <div className="text-sm text-muted-foreground mb-1">Additional Notes</div>
                        <div className="text-foreground">{formData.notes}</div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      onClick={() => setStep(4)}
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
                      <CalendarIcon className="w-5 h-5 mr-2" />
                      Book My Appointment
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
