import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesBentoGrid from '@/components/sections/features/FeaturesBentoGrid';
import HeroCenteredLogos from '@/components/sections/hero/HeroCenteredLogos';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import { CheckCircle, Clock, Star } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroCenteredLogos
      avatarsSrc={[
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
      ]}
      avatarText="Trusted by 500+ local homeowners"
      title="Trusted Pool Repair & Supply in Delran, NJ"
      description="Professional maintenance, repair, and supply solutions for your backyard oasis. Serving the South Jersey area with reliable, 5-star service."
      primaryButton={{
        text: "Call Now",
        href: "tel:+18567642233",
      }}
      secondaryButton={{
        text: "Get a Free Quote",
        href: "#contact",
      }}
      names={["Hayward", "Pentair", "Jandy", "Raypak"]}
      imageSrc="http://img.b2bpic.net/free-photo/stylish-young-beautiful-fit-slim-blonde-woman-summer-blue-top-short-skirt_343596-3080.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesBentoGrid
      tag="Our Services"
      title="Expert Care for Your Pool"
      description="From equipment repairs to routine maintenance, we keep your pool crystal clear and running smoothly."
      features={[
        {
          title: "Pump & Filter Repair",
          description: "Expert diagnostics and repairs for all major pool pump and filtration systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/sexy-blonde-girl-blue-swimsuit-having-rest-sauna-swimming-pool_627829-9159.jpg",
        },
        {
          title: "Maintenance Plans",
          description: "Routine cleaning and chemical balancing to ensure your pool is always ready for a swim.",
          imageSrc: "http://img.b2bpic.net/free-photo/ropes-tied-metal-bollard_1156-50.jpg",
        },
        {
          title: "Leak Detection",
          description: "Professional identification and fixing of stubborn leaks to save water and money.",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-woman-planting-sprouts-garden_23-2147714879.jpg",
        },
        {
          title: "Opening & Closing",
          description: "Seamless seasonal transitions for your swimming pool with full winterizing and spring start-up services.",
          imageSrc: "http://img.b2bpic.net/free-photo/skateboarder-riding-sunny-day_23-2147678299.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="About Us"
      title="Local Service You Can Rely On"
      description="Based in Delran, NJ, Aqua Pool Services & Supply LLC has served the South Jersey community for years. We pride ourselves on transparent communication, high-quality workmanship, and keeping your pool looking its best all season long."
      items={[
        {
          icon: CheckCircle,
          title: "Licensed & Insured",
          description: "Peace of mind knowing your pool is in professional hands.",
        },
        {
          icon: Star,
          title: "5-Star Service",
          description: "Top-rated expertise recognized by our happy local community.",
        },
        {
          icon: Clock,
          title: "Fast Scheduling",
          description: "We respect your time with prompt and dependable service.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/enjoying-vacation_1098-14477.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="Reviews"
      title="Loved by Delran Pool Owners"
      description="Join our growing list of satisfied customers who trust us with their backyard paradise."
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Homeowner",
          company: "Delran",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-pool_23-2148588693.jpg",
        },
        {
          id: "2",
          name: "David W.",
          role: "Client",
          company: "South Jersey",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-african-american-woman-smiling-cheerful-friendly-face-laughing-confident_839833-29956.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Homeowner",
          company: "Delran",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-having-fun-enjoying-swimming-pool_259150-59138.jpg",
        },
        {
          id: "4",
          name: "James B.",
          role: "Client",
          company: "South Jersey",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-stylish-blond-smiling-woman-straw-red-hat-blouse-summer-fashion-outfit-holding-using-smart-phone-cafe_285396-8349.jpg",
        },
        {
          id: "5",
          name: "Linda P.",
          role: "Homeowner",
          company: "Delran",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-pool-holding-watermelon_23-2148226154.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="location" data-section="location">
    <SectionErrorBoundary name="location">
          <MetricsMediaCards
      tag="Service Area"
      title="Serving Delran & Surrounding Areas"
      description="We are proudly located at 205 Fullwood Rd and serve residential and commercial pools throughout the South Jersey region."
      metrics={[
        {
          value: "205",
          title: "Location",
          description: "Fullwood Rd, Delran, NJ 08075",
          imageSrc: "http://img.b2bpic.net/free-photo/map-illinois-gold-glitter-map-dark-background_559531-11080.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact"
      text="Ready to get your pool back in perfect shape? Contact us today for a free quote."
      primaryButton={{
        text: "Call +1 856-764-2233",
        href: "tel:+18567642233",
      }}
      secondaryButton={{
        text: "Email Us",
        href: "mailto:info@aquapoolservices.com",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
