import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaLink } from "@/components/Cta";
import { photos, proceso, servicios } from "@/lib/site";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "GRANADAte Eventos | Bodas, celebraciones y experiencias en Granada" },
      {
        name: "description",
        content:
          "Organización integral de bodas y eventos en Granada: diseño de espacios, decoración, mobiliario, candy bar, carritos gastronómicos y caravana food truck.",
      },
      { property: "og:title", content: "GRANADAte Eventos | Bodas y celebraciones en Granada" },
      {
        property: "og:description",
        content:
          "Convertimos tus ideas en experiencias únicas. Organización integral o los servicios que quieras delegar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/eventos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/eventos" }],
  }),
  component: EventosPage,
});

const filosofia = [
  "Atención personalizada",
  "Asesoramiento",
  "Adaptación a tus gustos",
  "Adaptación a tus necesidades",
  "Adaptación a tu presupuesto",
  "Cuidado de los detalles",
];

function EventosPage() {
  return (
    <>
      <Header overHero />
      <main>
        <PageHeader
          eyebrow="GRANADAte Eventos"
          title="Convertimos tus ideas en experiencias únicas"
          intro="Bodas, celebraciones, diseño de espacios, decoración y experiencias gastronómicas. Organizamos el evento completo o solo aquello que quieras delegar en nosotros."
          image={photos.espacioEvento}
          alt="Espacio de celebración decorado al atardecer con velas y luces cálidas"
        />

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Nuestra filosofía</p>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
                Escuchamos primero. Después diseñamos.
              </h2>
            </Reveal>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {filosofia.map((f, i) => (
                <Reveal
                  as="li"
                  key={f}
                  delay={i * 60}
                  className="border-t border-border pt-4 text-lg"
                >
                  {f}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <img
            src={photos.boda}
            alt="Celebración de boda en un espacio de estilo andaluz"
            loading="lazy"
            className="h-[70vh] w-full object-cover"
          />
          <div className="absolute inset-0 bg-cocoa/55" />
          <div className="absolute inset-0 flex items-center px-5 md:px-10">
            <Reveal className="mx-auto w-full max-w-[1400px]">
              <p className="eyebrow text-accent">Bodas</p>
              <h2 className="mt-4 max-w-2xl text-4xl leading-[1.08] text-cream md:text-6xl">
                Una boda perfecta requiere un servicio exclusivo y a medida.
              </h2>
              <p className="mt-6 max-w-xl leading-relaxed text-cream/80">
                Nos encargamos de la organización integral de tu boda —también boda
                civil— o únicamente de aquellas necesidades específicas que quieras
                delegar en nosotros.
              </p>
              <CtaLink to="/contacto" variant="light" className="mt-10">
                Cuéntanos qué tienes en mente
              </CtaLink>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Servicios</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Todo lo que podemos poner en tu celebración
            </h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s, i) => (
              <ServiceCard
                key={s.slug}
                nombre={s.nombre}
                descripcion={s.descripcion}
                imagen={s.imagen}
                alt={s.alt}
                delay={(i % 3) * 90}
              />
            ))}
          </ul>
        </section>

        <section className="bg-sand px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <p className="eyebrow">¿Cómo trabajamos?</p>
            </Reveal>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {proceso.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 70} className="border-t border-border pt-5">
                  <span className="font-display text-4xl text-primary/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-xl leading-snug">{p}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-16 flex flex-wrap gap-4">
              <CtaLink to="/contacto">Cuéntanos qué tienes en mente</CtaLink>
              <CtaLink to="/servicios" variant="outline">
                Ver todos los servicios
              </CtaLink>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
