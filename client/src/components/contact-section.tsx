import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Phone, MessageCircle, Send, MapPin, CheckCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Card } from "@/components/ui/card";

const contactFormSchema = z.object({
  name: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("Email invalido").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  whatsapp: z.string().optional().or(z.literal("")),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
}).refine((data) => {
  if (data.preferredContact === "email") return !!data.email && data.email.length > 0;
  if (data.preferredContact === "phone") return !!data.phone && data.phone.length > 0;
  if (data.preferredContact === "whatsapp") return !!data.whatsapp && data.whatsapp.length > 0;
  return true;
}, {
  message: "Por favor proporciona tu informacion de contacto",
  path: ["preferredContact"],
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactSection() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      whatsapp: "",
      preferredContact: "whatsapp",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      toast({
        title: "Mensaje enviado",
        description: "Nos pondremos en contacto contigo pronto.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "No se pudo enviar el mensaje. Intenta de nuevo.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "bere@aromasforthesoul.com",
    },
    {
      icon: SiWhatsapp,
      label: "WhatsApp",
      value: "Escribenos por WhatsApp",
    },
    {
      icon: Phone,
      label: "Texto / Text",
      value: "(510) 750-0144",
    },
    {
      icon: MapPin,
      label: "Ubicacion",
      value: "Fremont, CA, USA",
    },
  ];

  if (submitted) {
    return (
      <section className="py-20 sm:py-28 bg-card" data-testid="section-contact">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="text-success-title">
              Mensaje Enviado
            </h2>
            <p className="text-muted-foreground text-lg font-sans mb-8" data-testid="text-success-message">
              Gracias por tu interes en Aromas for the Soul.
              Nos pondremos en contacto contigo muy pronto para platicar sobre tu pedido personalizado.
            </p>
            <Button onClick={() => setSubmitted(false)} data-testid="button-send-another">
              Enviar otro mensaje
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-28 bg-card" data-testid="section-contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.25em] uppercase font-sans font-medium" data-testid="text-contact-label">
            Contactanos / Contact Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4" data-testid="text-contact-title">
            Hagamos Realidad tu Vision
          </h2>
          <p className="text-muted-foreground/60 text-sm italic font-sans mb-6">Let's Make Your Vision a Reality</p>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans" data-testid="text-contact-description">
            Cuentanos que tienes en mente y te daremos una cotizacion personalizada.
            Cada pieza es unica, asi como tu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                Informacion de Contacto
              </h3>
              <p className="text-muted-foreground text-sm font-sans leading-relaxed">
                Estamos aqui para ayudarte a crear la pieza perfecta.
                Escoge la forma que prefieras para comunicarte con nosotros.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={info.label} className="flex items-center gap-4" data-testid={`contact-info-${index}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                    <info.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-sans">{info.label}</p>
                    <p className="text-foreground text-sm font-medium font-sans">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <Card className="p-5">
              <p className="text-sm text-muted-foreground font-sans leading-relaxed italic">
                "Cada vela que creamos lleva un pedazo de nuestra alma.
                Nos encanta trabajar contigo para crear algo verdaderamente especial."
              </p>
              <p className="text-sm text-foreground font-serif font-semibold mt-3">
                — Aromas for the Soul
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <Card className="p-6 sm:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans">Nombre completo *</FormLabel>
                        <FormControl>
                          <Input placeholder="Tu nombre" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="preferredContact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans">Como prefieres que te contactemos? *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-preferred-contact">
                              <SelectValue placeholder="Selecciona una opcion" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            <SelectItem value="phone">Mensaje de texto</SelectItem>
                            <SelectItem value="email">Correo electronico</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {form.watch("preferredContact") === "email" && (
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans">Correo electronico</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="tu@email.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {form.watch("preferredContact") === "phone" && (
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans">Numero de telefono</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+1 (510) 000-0000" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {form.watch("preferredContact") === "whatsapp" && (
                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans">Numero de WhatsApp</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+1 (510) 000-0000" {...field} data-testid="input-whatsapp" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans">Describe tu pedido *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Cuentanos que tienes en mente... tipo de vela, colores, aromas, ocasion, cantidad, etc."
                            className="resize-none min-h-[120px]"
                            {...field}
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={mutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {mutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                        />
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Enviar Mensaje
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}