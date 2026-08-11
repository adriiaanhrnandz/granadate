import { Link } from "@tanstack/react-router";
import { Instagram, Facebook } from "lucide-react";
import { contacto, redes } from "@/lib/site";

const columnas: { titulo: string; items: { to: string; label: string }[] }[] = [
  {
    titulo: "GRANADAte",
    items: [
      { to: "/", label: "Inicio" },
      { to: "/nosotros", label: "Nosotros" },
      { to: "/contacto", label: "Contacto" },
    ],
  },
  {
    titulo: "Eventos",
    items: [
      { to: "/eventos", label: "Bodas y celebraciones" },
      { to: "/servicios", label: "Servicios" },
      { to: "/servicios", label: "Experiencias" },
    ],
  },
  {
    titulo: "Viajes",
    items: [
      { to: "/viajes", label: "Lunas de miel" },
      { to: "/viajes", label: "Viajes personalizados" },
      { to: "/viajes", label: "Destinos" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-cocoa text-cocoa-foreground">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-2 md:px-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-3xl tracking-[0.1em]">
            GRANADA<em className="not-italic text-accent">te</em>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cocoa-foreground/70">
            Creamos experiencias en Granada: eventos y celebraciones, y viajes
            diseñados a medida con nuestra propia agencia.
          </p>
          <div className="mt-6 flex gap-4">
            <a href={contacto.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram className="h-5 w-5 transition-opacity hover:opacity-60" />
            </a>
            <a href={contacto.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook className="h-5 w-5 transition-opacity hover:opacity-60" />
            </a>
          </div>
          <ul className="mt-6 space-y-1 text-xs text-cocoa-foreground/55">
            {redes.map((r) => (
              <li key={r.handle}>
                <a href={r.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                  {r.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columnas.map((col) => (
          <nav key={col.titulo} className="flex flex-col gap-3 text-sm">
            <p className="eyebrow text-accent">{col.titulo}</p>
            {col.items.map((i) => (
              <Link
                key={i.label}
                to={i.to}
                className="text-cocoa-foreground/75 transition-colors hover:text-accent"
              >
                {i.label}
              </Link>
            ))}
          </nav>
        ))}

        <div className="space-y-6 text-sm text-cocoa-foreground/75">
          <p className="eyebrow text-accent">Contacto</p>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cocoa-foreground/50">
              {contacto.eventos.titulo}
            </p>
            {contacto.eventos.telefonos.map((t) => (
              <p key={t} className="mt-2">
                <a href={`tel:+34${t.replace(/\s/g, "")}`}>{t}</a>
              </p>
            ))}
            <p className="mt-1">
              <a href={`mailto:${contacto.eventos.email}`}>{contacto.eventos.email}</a>
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cocoa-foreground/50">
              {contacto.viajes.titulo}
            </p>
            {contacto.viajes.telefonos.map((t) => (
              <p key={t} className="mt-2">
                <a href={`tel:+34${t.replace(/\s/g, "")}`}>{t}</a>
              </p>
            ))}
            <p className="mt-1">
              <a href={`mailto:${contacto.viajes.email}`}>{contacto.viajes.email}</a>
            </p>
          </div>
          <p className="leading-relaxed">{contacto.direccion}</p>
        </div>
      </div>
      <div className="border-t border-cocoa-foreground/15 px-5 py-6 md:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-4 text-xs text-cocoa-foreground/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} GRANADAte. Todos los derechos reservados.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link
              to="/legal/$doc"
              params={{ doc: "aviso-legal" }}
              className="transition-colors hover:text-accent"
            >
              Aviso legal
            </Link>
            <Link
              to="/legal/$doc"
              params={{ doc: "privacidad" }}
              className="transition-colors hover:text-accent"
            >
              Política de privacidad
            </Link>
            <Link
              to="/legal/$doc"
              params={{ doc: "cookies" }}
              className="transition-colors hover:text-accent"
            >
              Política de cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}