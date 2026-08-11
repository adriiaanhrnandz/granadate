import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function ServiceCard({
  nombre,
  descripcion,
  imagen,
  alt,
  to = "/servicios",
  delay = 0,
  aspect = "aspect-[4/5]",
}: {
  nombre: string;
  descripcion: string;
  imagen?: string | undefined;
  alt?: string | undefined;
  to?: string;
  delay?: number;
  aspect?: string;
}) {
  return (
    <Reveal as="li" delay={delay} variant="up" className="group">
      <Link to={to} className="block">
        <div className="overflow-hidden bg-sand">
          {imagen && (
            <img
              src={imagen}
              alt={alt ?? nombre}
              loading="lazy"
              className={`${aspect} w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]`}
            />
          )}
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="min-w-0 text-2xl">{nombre}</h3>
          <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-primary transition-transform duration-500 ease-out group-hover:translate-x-1" />
        </div>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {descripcion}
        </p>
      </Link>
    </Reveal>
  );
}
