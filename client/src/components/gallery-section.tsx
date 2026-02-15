import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryItems = [
  {
    src: "/images/gallery-1.png",
    title: "Angel Guardian",
    category: "Figurillas",
  },
  {
    src: "/images/gallery-2.png",
    title: "Ramo de Rosas Rojas",
    category: "Arreglos Florales",
  },
  {
    src: "/images/gallery-3.png",
    title: "Catrina Dia de Muertos",
    category: "Edicion Especial",
  },
  {
    src: "/images/gallery-4.png",
    title: "Bouquet de Girasoles",
    category: "Arreglos Florales",
  },
  {
    src: "/images/gallery-5.png",
    title: "Centro de Mesa Nupcial",
    category: "Bodas",
  },
  {
    src: "/images/gallery-6.png",
    title: "Virgen de Guadalupe",
    category: "Espiritual",
  },
  {
    src: "/images/gallery-7.png",
    title: "Altar Sagrado",
    category: "Espiritual",
  },
  {
    src: "/images/gallery-8.png",
    title: "Bouquet de Lavanda",
    category: "Arreglos Florales",
  },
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