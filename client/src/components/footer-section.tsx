import { Flame } from "lucide-react";

interface FooterProps {
  onAboutClick: () => void;
  onGalleryClick: () => void;
  onServicesClick: () => void;
  onContactClick: () => void;
}

export function FooterSection({ onAboutClick, onGalleryClick, onServicesClick, onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground py-12 sm:py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-amber-400" />
              <span className="font-serif text-lg font-bold text-background tracking-wide">
                Aromas for the Soul
              </span>
            </div>
            <p className="text-background/60 text-sm font-sans leading-relaxed max-w-xs">
              Esculpiendo Luz para el Espiritu.
              Velas artesanales personalizadas hechas con amor en Fremont, CA.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-background mb-4 uppercase tracking-wider">
              Navegacion
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Nosotros", onClick: onAboutClick },
                { label: "Galeria", onClick: onGalleryClick },
                { label: "Servicios", onClick: onServicesClick },
                { label: "Contacto", onClick: onContactClick },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={item.onClick}
                    className="text-background/50 text-sm font-sans hover:text-background/80 transition-colors"
                    data-testid={`link-footer-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-background mb-4 uppercase tracking-wider">
              Servicios
            </h4>
            <ul className="space-y-2 text-background/50 text-sm font-sans">
              <li>Bodas y Bautizos</li>
              <li>Cumpleanos y Fiestas</li>
              <li>Funerales y Memoriales</li>
              <li>Figurillas Esculturicas</li>
              <li>Pedidos Personalizados</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/40 text-xs font-sans">
            &copy; {currentYear} Aromas for the Soul. Todos los derechos reservados.
          </p>
          <p className="text-background/40 text-xs font-sans">
            aromasforthesoul.com
          </p>
        </div>
      </div>
    </footer>
  );
}