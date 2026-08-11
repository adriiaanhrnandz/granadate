import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CtaLink } from "@/components/Cta";
import { photos, contacto } from "@/lib/site";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros | GRANADAte, eventos y viajes en Granada" },
      {
        name: "description",
        content:
          "Conoce GRANADAte: una empresa joven, dinámica e innovadora de Granada dedicada a bodas, eventos y viajes de novios.",
      },
      { property: "og:title", content: "Nosotros | GRANADAte" },
      {
        property: "og:description",
        content:
          "Una empresa joven, dinámica e innovadora, dispuesta a convertir tu evento en una ocasión única e irrepetible.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/nosotros" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/nosotros" },
    ],
  }),
  component: NosotrosPage,
});

function NosotrosPage() {
  return (
    <>
      <Header overHero />
      <main>
        <PageHeader
          eyebrow="Nosotros"
          title="Personas que convierten ideas en experiencias"
          intro="Somos un equipo joven, dinámico e innovador de Granada. Nos gusta escuchar, asesorar y cuidar los detalles, tanto en un evento como en un viaje."
          image={photos.heroGeneral}
          alt="Mesa larga decorada en un patio mediterráneo con luz dorada"
        />

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="text-3xl leading-tight md:text-4xl">
                Cada proyecto empieza con una conversación.
              </h2>
              <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
                Trabajamos con atención personalizada y asesoramiento, adaptándonos a
                tus gustos, a tus necesidades y a tu presupuesto, y cuidando cada uno de
                los detalles. No trabajamos con paquetes cerrados: partimos siempre de
                lo que tú imaginas.
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                GRANADAte se organiza en dos áreas: <strong>GRANADAte Eventos</strong>,
                para la organización integral de bodas y celebraciones, el diseño de
                espacios y las experiencias gastronómicas; y{" "}
                <strong>GRANADAte Viajes</strong>, nuestra propia agencia de viajes,
                especializada en lunas de miel y viajes personalizados.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <CtaLink to="/eventos">GRANADAte Eventos</CtaLink>
                <CtaLink to="/viajes" variant="outline">
                  GRANADAte Viajes
                </CtaLink>
                <CtaLink to="/contacto" variant="ghost">
                  Cuéntanos tu idea
                </CtaLink>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <img
                src={photos.decoracion}
                alt="Detalle de decoración floral en tonos terracota"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {contacto.direccion}
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}