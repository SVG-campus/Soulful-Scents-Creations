import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import blueRose from "@assets/2026-01-08_12-52-21_000_1771124817169.png";
import wineCandleSnow from "@assets/2026-01-04_19-53-59_000_1771124829285.png";
import dragonEgg from "@assets/2026-02-13_20-23-20_000_1771124831782.jpeg";
import bicycleCandle from "@assets/2026-01-08_12-51-48_000_1771124835387.jpeg";
import wingsHeart from "@assets/2025-09-26_18-51-39_000_(2026-02-12T02_52_14.972)_1771124837551.jpeg";
import pinkCandleSnow from "@assets/2026-01-04_19-21-59_000_1771124840054.png";
import wingsHeartPink from "@assets/2025-09-26_18-51-39_000_1771124842316.jpeg";
import pinkBallCandle from "@assets/2026-01-04_19-56-12_000_1771124844173.jpeg";
import giftWrapped from "@assets/2025-10-24_19-04-39_000_1771124850639.png";
import santaCandle from "@assets/2025-11-26_18-19-46_088_1771124852841.jpeg";

const galleryItems = [
  { src: blueRose, title: "Rosa Azul Personalizada", category: "Bautizos" },
  { src: wingsHeartPink, title: "Corazon Alado R&M", category: "Bodas" },
  { src: dragonEgg, title: "Dragon Escultorico", category: "Figurillas" },
  { src: bicycleCandle, title: "Bicicleta con Flores", category: "Regalos" },
  { src: wingsHeart, title: "Corazon Alado J&M", category: "Bodas" },
  { src: pinkCandleSnow, title: "Copa Festiva Navidad", category: "Fiestas" },
  { src: wineCandleSnow, title: "Copa Floral Invernal", category: "Celebraciones" },
  { src: pinkBallCandle, title: "Copa Rosa Elegante", category: "Cumpleanos" },
  { src: giftWrapped, title: "Vela Envuelta para Regalo", category: "Regalos" },
  { src: santaCandle, title: "Santa Claus Navidad", category: "Navidad" },
];

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section className="py-20 sm:py-28 bg-card" data-testid="section-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.25em] uppercase font-sans font-medium" data-testid="text-gallery-label">
            Nuestras Creaciones / Our Creations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4" data-testid="text-gallery-title">
            Galeria de Arte en Cera
          </h2>
          <p className="text-muted-foreground/60 text-sm italic font-sans mb-6">Wax Art Gallery</p>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans" data-testid="text-gallery-description">
            Cada pieza es unica, esculpida a mano con dedicacion y amor.
            Explora algunas de nuestras creaciones mas recientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group cursor-pointer relative rounded-md overflow-hidden aspect-[3/4]"
              onClick={() => setSelectedImage(item)}
              data-testid={`gallery-item-${index}`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-serif font-semibold text-sm">{item.title}</p>
                <p className="text-white/70 text-xs font-sans mt-1">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full rounded-md"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-md">
                <p className="text-white font-serif text-xl font-semibold">{selectedImage.title}</p>
                <p className="text-white/70 text-sm font-sans mt-1">{selectedImage.category}</p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-3 right-3 text-white bg-black/40 backdrop-blur-sm"
                onClick={() => setSelectedImage(null)}
                data-testid="button-close-lightbox"
              >
                <X />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}