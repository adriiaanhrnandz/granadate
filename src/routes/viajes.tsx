import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { LeadForm } from "@/components/LeadForm";
import { CtaLink } from "@/components/Cta";
import { viajes, photos, contacto } from "@/lib/site";

export const Route = createFileRoute("/viajes")({
  head: () => ({
    meta: [
      { title: "GRANADAte Viajes | Agencia de viajes personalizados en Granada" },
      {
        name: "description",
        content:
          "Agencia de viajes en Granada: lunas de miel, islas y destinos exóticos, safaris, cruceros y viajes diseñados completamente a medida.",
      },
      { property: "og:title", content: "GRANADAte Viajes | Viajes personalizados" },
      {
        property: "og:description",
        content:
          "El viaje que imaginas, organizado para ti. Cuéntanos qué tienes en mente y preparamos una propuesta a medida.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/viajes" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/viajes" }],
  }),
  component: ViajesPage,
});

const comoTrabajamos = [
  {
    titulo: "Nos contáis qué imagináis",
    texto: "Destino, fechas, duración, presupuesto aproximado o simplemente una idea.",
  },
  {
    titulo: "Diseñamos la propuesta",
    texto: "Buscamos vuelos, alojamientos y experiencias que encajen con vosotros.",
  },
  {
    titulo: "Lo ajustamos juntos",
    texto: "Revisamos la propuesta hasta que el viaje sea exactamente el que queréis.",
  },
  {
    titulo: "Nos encargamos de todo",
    texto: "Gestionamos la reserva y os acompañamos antes, durante y después del viaje.",
  },
];

function ViajesPage() {
  return (
    <>
      <Header overHero />
      <main>
        <PageHeader
          eyebrow="GRANADAte Viajes"
          title="El viaje que imaginas, organizado para ti"
          intro="Nuestra propia agencia de viajes: lunas de miel, islas y destinos exóticos, safaris, cruceros y viajes diseñados completamente a medida."
          image={photos.heroViajes}
          alt="Pareja paseando por un sendero costero frente al mar al atardecer"
        />

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Qué organizamos</p>
            <h2 className="mt-4 text-3xl leading-tight md:text-5xl">
              Vosotros nos contáis cómo lo imagináis. Nosotros lo preparamos.
            </h2>
          </Reveal>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
            {viajes.map((v, i) => (
              <Reveal as="li" key={v.nombre} delay={i * 80} variant="scale" className="group">
                <div className="overflow-hidden">
                  <img
                    src={v.imagen}
                    alt={v.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-5 text-2xl">{v.nombre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {v.descripcion}
                </p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden">
          <img
            src={photos.lunaDeMiel}
            alt="Terraza con piscina privada frente al mar al atardecer"
            loading="lazy"
            className="h-[65vh] w-full object-cover"
          />
          <div className="absolute inset-0 bg-cocoa/55" />
          <div className="absolute inset-0 flex items-center px-5 md:px-10">
            <Reveal className="mx-auto w-full max-w-[1400px]">
              <p className="eyebrow text-accent">Lunas de miel</p>
              <h2 className="mt-4 max-w-2xl text-4xl leading-[1.08] text-cream md:text-6xl">
                El viaje de novios también forma parte del sueño.
              </h2>
              <CtaLink to="/contacto" variant="light" className="mt-10">
                Planifica tu viaje
              </CtaLink>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Cómo lo hacemos</p>
            <h2 className="mt-4 text-3xl leading-tight md:text-4xl">
              Asesoramiento personal, sin reservas automáticas.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {comoTrabajamos.map((p, i) => (
              <Reveal as="li" key={p.titulo} delay={i * 70} className="border-t border-border pt-5">
                <span className="font-display text-4xl text-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl leading-snug">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.texto}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="formulario-viajes" className="bg-sand px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">GRANADAte Viajes</p>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
                Cuéntanos qué viaje tienes en mente
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
                Revisaremos vuestra solicitud y nos pondremos en contacto personalmente
                para preparar la propuesta.
              </p>
              <p className="mt-8 text-sm text-muted-foreground">
                {contacto.viajes.telefonos.join(" · ")}
                <br />
                <a href={`mailto:${contacto.viajes.email}`} className="text-primary">
                  {contacto.viajes.email}
                </a>
              </p>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <LeadForm tipo="viaje" lockTipo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
