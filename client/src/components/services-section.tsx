import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart, Cross, Gift, Star, Cake, Church } from "lucide-react";

const services = [
  {
    icon: Church,
    title: "Bodas",
    titleEn: "Weddings",
    description: "Centros de mesa, recuerdos y arreglos personalizados para hacer de tu boda un evento inolvidable.",
  },
  {
    icon: Cross,
    title: "Bautizos y Primeras Comuniones",
    titleEn: "Baptisms & First Communions",
    description: "Recuerdos y centros de mesa unicos para celebrar estos momentos espirituales tan importantes.",
  },
  {
    icon: Cake,
    title: "Cumpleanos y Fiestas",
    titleEn: "Birthdays & Parties",
    description: "Velas y arreglos personalizados para cumpleanos, baby showers, fiestas tematicas y toda celebracion.",
  },
  {
    icon: Heart,
    title: "Funerales y Memoriales",
    titleEn: "Funerals & Memorials",
    description: "Piezas conmemorativas llenas de amor y respeto para honrar la memoria de tus seres queridos.",
  },
  {
    icon: Star,
    title: "Figurillas Esculturicas",
    titleEn: "Sculptural Figurines",
    description: "Angeles, dragones, santos y figuras personalizadas esculpidas a mano con detalle extraordinario.",
  },
  {
    icon: Gift,
    title: "Pedidos Personalizados",
    titleEn: "Custom Orders",
    description: "Cuentanos tu vision y la haremos realidad. Cualquier forma, color, aroma y tamano que imagines.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 sm:py-28 bg-background" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.25em] uppercase font-sans font-medium" data-testid="text-services-label">
            Lo Que Ofrecemos / What We Offer
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4" data-testid="text-services-title">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground/60 text-sm italic font-sans mb-6">Our Services</p>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans" data-testid="text-services-description">
            Especializados en arreglos escultoricos personalizados y figurillas de cera.
            Todo hecho a mano con materiales de la mas alta calidad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card className="p-6 h-full hover-elevate" data-testid={`card-service-${index}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-card-foreground mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs text-muted-foreground/70 font-sans italic mb-2">
                      {service.titleEn}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}