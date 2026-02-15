import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { allGalleryItems, type GalleryItem } from "@/lib/gallery-data";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState<string>("Todas");

  const categories = ["Todas", ...Array.from(new Set(allGalleryItems.map(item => item.category)))];

  const filteredItems = filter === "Todas"
    ? allGalleryItems
    : allGalleryItems.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back-home">
              <ArrowLeft />
            </Button>
          </Link>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-foreground" data-testid="text-gallery-page-title">
              Galeria Completa
            </h1>
            <p className="text-muted-foreground/60 text-xs font-sans italic">Full Gallery</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8" data-testid="gallery-filters">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(cat)}
              data-testid={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </Button>
          ))}
        </div>

        <p className="text-muted-foreground text-sm font-sans mb-6">
          {filteredItems.length} {filteredItems.length === 1 ? "pieza" : "piezas"}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="group cursor-pointer relative rounded-md overflow-hidden aspect-[3/4]"
              onClick={() => setSelectedImage(item)}
              data-testid={`gallery-full-item-${index}`}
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

        <div className="text-center mt-12">
          <Link href="/">
            <Button variant="outline" data-testid="button-back-to-home">
              Volver al Inicio / Back to Home
            </Button>
          </Link>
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
                data-testid="button-close-lightbox-full"
              >
                <X />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
