import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { LeadForm } from "@/components/LeadForm";
import { CtaAnchor } from "@/components/Cta";
import { contacto } from "@/lib/site";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | GRANADAte Eventos y Viajes en Granada" },
      {
        name: "description",
        content:
          "Cuéntanos tu idea y preparamos una propuesta a medida para tu boda, evento o viaje. Teléfono 958 19 08 18 · Pinos Puente, Granada.",
      },
      { property: "og:title", content: "Contacto | GRANADAte" },
      {
        property: "og:description",
        content:
          "Solicita tu propuesta para bodas, eventos y viajes de novios en Granada.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://granadate-dream-weavers.lovable.app/contacto" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://granadate-dream-weavers.lovable.app/contacto" },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-36 md:px-10 md:pt-44">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Contacto</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-7xl">Cuéntanos tu idea</h1>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              ¿Un evento o un viaje? Explícanos qué necesitas y nos pondremos en
              contacto contigo personalmente para preparar una propuesta a medida.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <LeadForm tipo="evento" />
            </div>

            <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
              <div>
                <p className="eyebrow">{contacto.eventos.titulo}</p>
                <div className="mt-3 space-y-1 text-lg">
                  {contacto.eventos.telefonos.map((t) => (
                    <p key={t}>
                      <a href={`tel:+34${t.replace(/\s/g, "")}`}>{t}</a>
                    </p>
                  ))}
                  <p>
                    <a href={`mailto:${contacto.eventos.email}`} className="text-primary">
                      {contacto.eventos.email}
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <p className="eyebrow">{contacto.viajes.titulo}</p>
                <div className="mt-3 space-y-1 text-lg">
                  {contacto.viajes.telefonos.map((t) => (
                    <p key={t}>
                      <a href={`tel:+34${t.replace(/\s/g, "")}`}>{t}</a>
                    </p>
                  ))}
                  <p>
                    <a href={`mailto:${contacto.viajes.email}`} className="text-primary">
                      {contacto.viajes.email}
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <p className="eyebrow">Dirección</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {contacto.direccion}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <CtaAnchor href="tel:+34958190818" variant="outline" className="px-5 py-3">
                  <Phone className="h-4 w-4" /> Llamar
                </CtaAnchor>
                <CtaAnchor
                  href={contacto.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  className="px-5 py-3"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </CtaAnchor>
                <CtaAnchor
                  href={`mailto:${contacto.eventos.email}`}
                  variant="outline"
                  className="px-5 py-3"
                >
                  <Mail className="h-4 w-4" /> Email
                </CtaAnchor>
                <CtaAnchor
                  href={contacto.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  className="px-5 py-3"
                >
                  <MapPin className="h-4 w-4" /> Cómo llegar
                </CtaAnchor>
              </div>
            </aside>
          </div>
        </section>

        <section aria-label="Mapa de localización">
          <iframe
            title="Mapa de GRANADAte en Pinos Puente, Granada"
            src={contacto.mapEmbed}
            loading="lazy"
            className="h-[420px] w-full grayscale-[35%]"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}