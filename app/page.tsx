import { HeroSection } from "@/components/home/hero-section"
import { QuickServices } from "@/components/home/quick-services"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { Testimonials } from "@/components/home/testimonials"
import { ServiceArea } from "@/components/home/service-area"
import { TrustSection } from "@/components/home/trust-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickServices />
      <WhyChooseUs />
      <Testimonials />
      <ServiceArea />
      <TrustSection />
      <CTASection />
    </>
  )
}
