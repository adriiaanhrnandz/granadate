import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CtaLink } from "@/components/Cta";
import { servicios, photos } from "@/lib/site";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios para bodas y eventos | GRANADAte" },
      {
        name: "description",
        content:
          "Wedding planner, decoración, mobiliario, catering, candy bar, carritos de helados y crepes, food truck y sonido para bodas y eventos en Granada.",
      },
      { property: "og:title", content: "Servicios para bodas y eventos | GRANADAte" },
      {
        property: "og:description",
        content:
          "Todos los servicios de GRANADAte para tu celebración: organización, decoración, gastronomía y experiencias para invitados.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/servicios" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/servicios" },
    ],
  }),
  component: ServiciosPage,
});

function ServiciosPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow="GRANADAte Eventos"
          title="Servicios pensados para cada momento de tu celebración"
          intro="Desde la organización integral hasta los pequeños detalles que recordarán tus invitados."
          image={photos.decoracion}
          alt="Decoración de mesa con flores en tonos cálidos"
        />

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <ul className="space-y-24 md:space-y-32">
            {servicios.map((s, i) => (
              <Reveal as="li" key={s.slug} className="grid gap-8 md:grid-cols-12 md:items-center">
                <div
                  className={
                    s.imagen
                      ? `md:col-span-6 ${i % 2 ? "md:order-2" : ""}`
                      : "md:col-span-4"
                  }
                >
                  {s.imagen ? (
                    <img
                      src={s.imagen}
                      alt={s.alt ?? s.nombre}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <p className="font-display text-7xl text-primary/25">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                  )}
                </div>
                <div className={s.imagen ? "md:col-span-5 md:col-start-8" : "md:col-span-7"}>
                  {s.imagen && (
                    <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
                  )}
                  <h2 className="mt-3 text-3xl md:text-4xl">{s.nombre}</h2>
                  <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                    {s.descripcion}
                  </p>
                  <CtaLink to="/contacto" variant="ghost" className="mt-6">
                    Solicita tu propuesta →
                  </CtaLink>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="bg-cocoa px-5 py-24 text-center text-cocoa-foreground md:px-10">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-4xl md:text-5xl">
              ¿No encuentras lo que buscas? Cuéntanoslo.
            </h2>
            <CtaLink to="/contacto" variant="light" className="mt-9">
              Cuéntanos tu idea
            </CtaLink>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}