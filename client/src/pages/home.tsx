import { useRef } from "react";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { GallerySection } from "@/components/gallery-section";
import { ServicesSection } from "@/components/services-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";
import { Navbar } from "@/components/navbar";

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        onAboutClick={() => scrollTo(aboutRef)}
        onGalleryClick={() => scrollTo(galleryRef)}
        onServicesClick={() => scrollTo(servicesRef)}
        onContactClick={() => scrollTo(contactRef)}
      />
      <HeroSection onContactClick={() => scrollTo(contactRef)} />
      <div ref={aboutRef}>
        <AboutSection />
      </div>
      <div ref={galleryRef}>
        <GallerySection />
      </div>
      <div ref={servicesRef}>
        <ServicesSection />
      </div>
      <div ref={contactRef}>
        <ContactSection />
      </div>
      <FooterSection
        onAboutClick={() => scrollTo(aboutRef)}
        onGalleryClick={() => scrollTo(galleryRef)}
        onServicesClick={() => scrollTo(servicesRef)}
        onContactClick={() => scrollTo(contactRef)}
      />
    </div>
  );
}