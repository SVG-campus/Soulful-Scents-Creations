import { motion } from "framer-motion";
import { Flame, Heart, Palette, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Palette,
    title: "Arquitectura Botanica",
    description: "Elaboramos ramos de flores y figurillas hiperrealistas que no sirven solo como decoracion, sino como totems de intencion.",
  },
  {
    icon: Flame,
    title: "Cera Alquimica",
    description: "Mezcla patentada con dureza 9/10 que mantiene la delicada curva de cada petalo mientras libera aromas terapeuticos.",
  },
  {
    icon: Heart,
    title: "Hecho con Alma",
    description: "Cada pieza es esculpida a mano con tecnica de Doble Vertido para lograr colores degradados unicos en cada petalo.",
  },
  {
    icon: Shield,
    title: "Resistente al Calor",
    description: "Punto de fusion de 147.4F, ideal para el clima de Mexico y Latinoamerica. Resistente a roturas durante el envio.",
  },
];

export function AboutSection() {
  return (
    <section className="py-20 sm:py-28 bg-background" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.25em] uppercase font-sans font-medium" data-testid="text-about-label">
            Nuestra Esencia / Our Essence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4" data-testid="text-about-title">
            Arte que Ilumina el Alma
          </h2>
          <p className="text-muted-foreground/60 text-sm italic font-sans mb-6">Art that Illuminates the Soul</p>
          <p className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-sans mb-4" data-testid="text-about-description">
            En Aromas for the Soul, tendemos un puente entre la escultura de alto nivel y el bienestar espiritual.
            Nos especializamos en crear piezas unicas que transforman cualquier espacio en un santuario personal.
            A diferencia de las velas industriales, nuestras creaciones son obras de arte funcionales.
          </p>
          <p className="text-muted-foreground/60 text-sm max-w-3xl mx-auto leading-relaxed font-sans italic">
            At Aromas for the Soul, we bridge the gap between high-art sculpture and spiritual wellness.
            We specialize in creating unique pieces that transform any space into a personal sanctuary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 text-center h-full hover-elevate" data-testid={`card-feature-${index}`}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div data-testid="stat-formula">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-primary">48/39/13</p>
            <p className="text-muted-foreground text-sm mt-2 font-sans">Parafina / Estearina / Soya</p>
          </div>
          <div data-testid="stat-hardness">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-primary">9/10</p>
            <p className="text-muted-foreground text-sm mt-2 font-sans">Dureza de Cera</p>
          </div>
          <div data-testid="stat-temp">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-primary">147.4&#xb0;F</p>
            <p className="text-muted-foreground text-sm mt-2 font-sans">Punto de Fusion</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}