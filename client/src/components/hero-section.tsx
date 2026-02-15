import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onContactClick: () => void;
}

export function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/hero-candle.png)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-amber-200/90 text-sm tracking-[0.3em] uppercase font-sans">
              Botanical Architecture in Wax / Arquitectura Botanica en Cera
            </span>
            <Sparkles className="w-4 h-4 text-amber-300" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-4"
          data-testid="text-hero-title"
        >
          Aromas for the Soul
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-serif text-xl sm:text-2xl md:text-3xl text-amber-100/90 italic mb-3"
          data-testid="text-hero-tagline"
        >
          Esculpiendo Luz para el Espiritu
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="font-sans text-sm sm:text-base text-white/50 italic mb-2"
        >
          Sculpting Light for the Spirit
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto mb-10 font-sans"
          data-testid="text-hero-subtitle"
        >
          Velas artesanales esculturicas, arreglos florales y figurillas personalizadas.
          Cada pieza es una obra de arte unica hecha con amor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={onContactClick}
            className="text-base px-8"
            data-testid="button-hero-contact"
          >
            Solicita tu Cotizacion
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onContactClick}
            className="text-base px-8 backdrop-blur-sm bg-white/10 text-white border-white/30"
            data-testid="button-hero-gallery"
          >
            Ver Galeria
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-6 h-6 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}