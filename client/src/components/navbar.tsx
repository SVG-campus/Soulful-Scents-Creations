import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onAboutClick: () => void;
  onGalleryClick: () => void;
  onServicesClick: () => void;
  onContactClick: () => void;
}

export function Navbar({ onAboutClick, onGalleryClick, onServicesClick, onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Nosotros", labelEn: "About", onClick: onAboutClick },
    { label: "Galeria", labelEn: "Gallery", onClick: onGalleryClick },
    { label: "Servicios", labelEn: "Services", onClick: onServicesClick },
    { label: "Contacto", labelEn: "Contact", onClick: onContactClick },
  ];

  const handleNavClick = (onClick: () => void) => {
    setMobileOpen(false);
    onClick();
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <Flame className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-500 ${scrolled ? "text-primary" : "text-amber-300"}`} />
              <span
                className={`font-serif text-lg sm:text-xl font-bold tracking-wide transition-colors duration-500 ${
                  scrolled ? "text-foreground" : "text-white"
                }`}
                data-testid="text-brand-name"
              >
                Aromas for the Soul
              </span>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.onClick)}
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-md ${
                    scrolled
                      ? "text-foreground/80 hover:text-foreground"
                      : "text-white/85 hover:text-white"
                  }`}
                  data-testid={`link-nav-${item.labelEn.toLowerCase()}`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => handleNavClick(onContactClick)}
                className="ml-3"
                data-testid="button-nav-cta"
              >
                Cotizar Ahora
              </Button>
            </div>

            <Button
              size="icon"
              variant="ghost"
              className={`md:hidden ${scrolled ? "" : "text-white"}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="absolute top-16 left-0 right-0 bg-background border-b border-border p-4 space-y-1"
            >
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.onClick)}
                  className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors"
                  data-testid={`link-mobile-${item.labelEn.toLowerCase()}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2">
                <Button
                  className="w-full"
                  onClick={() => handleNavClick(onContactClick)}
                  data-testid="button-mobile-cta"
                >
                  Cotizar Ahora
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}