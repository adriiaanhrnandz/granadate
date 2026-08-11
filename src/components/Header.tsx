import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Instagram, Facebook } from "lucide-react";
import { cn } from "@/lib/utils";
import { contacto } from "@/lib/site";
import { CtaLink } from "@/components/Cta";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/eventos", label: "Eventos" },
  { to: "/viajes", label: "Viajes" },
  { to: "/servicios", label: "Servicios" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
];

export function Header({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overHero && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        transparent
          ? "bg-transparent py-5"
          : "border-b border-border/70 bg-background/95 py-3 backdrop-blur",
      )}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className={cn(
            "min-w-0 font-display text-2xl tracking-[0.12em] transition-colors",
            transparent ? "text-cream" : "text-foreground",
          )}
        >
          GRANADA<em className="not-italic text-primary">te</em>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-[0.68rem] font-medium uppercase tracking-[0.22em] transition-colors",
                transparent
                  ? "text-cream/85 hover:text-cream"
                  : "text-muted-foreground hover:text-primary",
              )}
              activeProps={{ className: transparent ? "text-cream" : "text-primary" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-4">
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={contacto.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de GRANADAte"
              className={cn(
                "transition-opacity hover:opacity-60",
                transparent ? "text-cream" : "text-foreground",
              )}
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={contacto.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook de GRANADAte"
              className={cn(
                "transition-opacity hover:opacity-60",
                transparent ? "text-cream" : "text-foreground",
              )}
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
          <CtaLink
            to="/contacto"
            variant={transparent ? "light" : "solid"}
            className="hidden px-5 py-3 md:inline-flex"
          >
            Cuéntanos tu idea
          </CtaLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className={cn(
              "shrink-0 lg:hidden",
              transparent ? "text-cream" : "text-foreground",
            )}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-3 border-t border-border bg-background px-5 pb-8 pt-6 lg:hidden">
          <nav className="flex flex-col gap-5">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <CtaLink to="/contacto" onClick={() => setOpen(false)} className="mt-7 w-full">
            Cuéntanos tu idea
          </CtaLink>
          <div className="mt-6 flex gap-5 text-muted-foreground">
            <a href={contacto.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={contacto.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}