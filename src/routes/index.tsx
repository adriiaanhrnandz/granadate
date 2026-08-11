import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaLink, CtaAnchor } from "@/components/Cta";
import { destacados, photos, proceso, viajes, redes, contacto } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GRANADAte | Eventos y viajes diseñados a medida en Granada" },
      {
        name: "description",
        content:
          "GRANADAte crea experiencias en Granada: organización de bodas y eventos, decoración y carritos gastronómicos, y viajes personalizados con nuestra propia agencia.",
      },
      {
        property: "og:title",
        content: "GRANADAte | Eventos y viajes diseñados a medida en Granada",
      },
      {
        property: "og:description",
        content:
          "Creamos experiencias que recordarás: eventos, celebraciones y viajes diseñados alrededor de ti.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/" }],
  }),
  component: Index,
});

const areas = [
  {
    eyebrow: "GRANADAte Eventos",
    titulo: "Convertimos tus ideas en experiencias únicas.",
    texto:
      "Desde bodas y celebraciones hasta la decoración, mobiliario, candy bars, carritos gastronómicos y food trucks. Diseñamos cada detalle para que tu evento tenga personalidad propia.",
    cta: "Descubrir GRANADAte Eventos",
    to: "/eventos",
    imagen: photos.espacioEvento,
    alt: "Espacio de celebración al atardecer con mesas, velas y luces cálidas",
  },
  {
    eyebrow: "GRANADAte Viajes",
    titulo: "El viaje que imaginas, organizado para ti.",
    texto:
      "Lunas de miel, destinos exóticos, cruceros, safaris o viajes diseñados completamente a medida. Tú nos cuentas qué imaginas y nosotros nos encargamos de darle forma.",
    cta: "Descubrir GRANADAte Viajes",
    to: "/viajes",
    imagen: photos.heroViajes,
    alt: "Pareja paseando por un sendero costero frente al mar",
  },
];

function Index() {
  return (
    <>
      <Header overHero />
      <main>
        <Hero
          image={photos.heroGeneral}
          alt="Mesa larga decorada en un patio mediterráneo con flores secas y luz dorada"
          eyebrow="Eventos · Viajes · Granada"
          title="Creamos experiencias que recordarás."
          subtitle="Eventos, celebraciones y viajes diseñados alrededor de ti."
          actions={
            <>
              <CtaLink to="/contacto">Cuéntanos tu idea</CtaLink>
              <CtaLink to="/nosotros" variant="light">
                Descubre GRANADAte
              </CtaLink>
            </>
          }
        />

        {/* INTRO DE MARCA */}
        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">GRANADAte</p>
              <h2 className="mt-5 text-4xl leading-[1.08] md:text-6xl">
                Hay ideas que merecen convertirse en experiencias.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={160}>
              <p className="leading-relaxed text-muted-foreground">
                Trabajamos personalmente cada proyecto: celebraciones y eventos,
                espacios y decoración, experiencias gastronómicas para los invitados,
                lunas de miel y viajes diseñados a medida. Nos cuentas lo que imaginas
                y nosotros le damos forma.
              </p>
              <CtaLink to="/nosotros" variant="ghost" className="mt-6 link-underline">
                Conócenos
              </CtaLink>
            </Reveal>
          </div>
        </section>

        {/* DOS GRANDES ÁREAS */}
        <section className="bg-sand" aria-labelledby="areas-titulo">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Dos formas de empezar</p>
              <h2 id="areas-titulo" className="mt-4 text-4xl leading-tight md:text-5xl">
                Quiero organizar un evento. O quiero preparar un viaje.
              </h2>
            </Reveal>

            <div className="mt-16 space-y-20 md:space-y-28">
              {areas.map((a, i) => (
                <Reveal
                  key={a.to}
                  delay={i * 80}
                  className="grid gap-10 lg:grid-cols-12 lg:items-center"
                >
                  <div
                    className={`overflow-hidden lg:col-span-7 ${
                      i % 2 ? "lg:order-2 lg:col-start-6" : ""
                    }`}
                  >
                    <Link to={a.to} className="group block overflow-hidden">
                      <img
                        src={a.imagen}
                        alt={a.alt}
                        loading="lazy"
                        className="aspect-[16/11] w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                  <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                    <p className="eyebrow">{a.eyebrow}</p>
                    <h3 className="mt-4 text-3xl leading-tight md:text-4xl">{a.titulo}</h3>
                    <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                      {a.texto}
                    </p>
                    <CtaLink to={a.to} className="mt-8">
                      {a.cta}
                    </CtaLink>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTOS DESTACADOS */}
        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">GRANADAte Eventos</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Cada celebración se compone de detalles
            </h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.map((s, i) => (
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
          <Reveal className="mt-14">
            <CtaLink to="/servicios">Descubrir todos los servicios</CtaLink>
          </Reveal>
        </section>

        {/* VIAJES */}
        <section className="bg-cocoa text-cocoa-foreground">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-6">
                <p className="eyebrow text-accent">GRANADAte Viajes</p>
                <h2 className="mt-4 text-4xl leading-tight text-cream md:text-5xl">
                  El viaje que imaginas, organizado para ti.
                </h2>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:col-start-8" delay={140}>
                <p className="leading-relaxed text-cocoa-foreground/75">
                  Contamos con nuestra propia agencia de viajes. Nos contáis qué tenéis
                  en mente y preparamos una propuesta personalmente, sin reservas
                  automáticas ni plantillas.
                </p>
              </Reveal>
            </div>

            <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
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
                  <h3 className="mt-5 text-xl text-cream">{v.nombre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-foreground/70">
                    {v.descripcion}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-14">
              <CtaLink to="/viajes" variant="light">
                Cuéntanos qué viaje tienes en mente
              </CtaLink>
            </Reveal>
          </div>
        </section>

        {/* PROCESO */}
        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="max-w-xl">
            <p className="eyebrow">¿Cómo trabajamos?</p>
            <h2 className="mt-4 text-3xl leading-tight md:text-4xl">
              Un proceso sencillo y personal, de principio a fin.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {proceso.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 70} className="border-t border-border pt-5">
                <span className="font-display text-4xl text-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-xl leading-snug">{p}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* REDES */}
        <section className="bg-sand px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <div className="min-w-0">
                <p className="eyebrow">Síguenos</p>
                <h2 className="mt-4 text-3xl md:text-5xl">@granadate</h2>
              </div>
              <CtaAnchor
                href={contacto.instagram}
                target="_blank"
                rel="noreferrer"
                variant="ghost"
                className="shrink-0"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </CtaAnchor>
            </Reveal>
            <Reveal className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {redes.map((r) => (
                <a
                  key={r.handle}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline transition-colors hover:text-primary"
                >
                  {r.handle}
                </a>
              ))}
            </Reveal>
            <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {[
                { img: photos.decoracion, alt: "Decoración floral en tonos terracota" },
                { img: photos.candyBar, alt: "Mesa de candy bar decorada" },
                { img: photos.helados, alt: "Carrito de helados vintage" },
                { img: photos.crepes, alt: "Estación de crepes en un evento" },
                { img: photos.foodTruck, alt: "Caravana food truck en una celebración" },
                { img: photos.lunaDeMiel, alt: "Terraza frente al mar al atardecer" },
              ].map((it, i) => (
                <Reveal as="li" key={i} delay={i * 60} variant="scale">
                  <div className="overflow-hidden">
                    <img
                      src={it.img}
                      alt={it.alt}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-[1000ms] ease-out hover:scale-[1.05]"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-6">
              <p className="text-xs text-muted-foreground">
                Imágenes de referencia. Próximamente, fotografías reales de GRANADAte.
              </p>
            </Reveal>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="mx-auto max-w-[1400px] px-5 py-28 text-center md:px-10 md:py-36">
          <Reveal>
            <p className="eyebrow">Empecemos</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
              Cuéntanos tu idea y nosotros nos encargamos del resto.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <CtaLink to="/contacto">
                Cuéntanos tu idea <ArrowRight className="h-4 w-4" />
              </CtaLink>
              <CtaAnchor href="tel:+34958190818" variant="outline">
                958 19 08 18
              </CtaAnchor>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
