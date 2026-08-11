import { createFileRoute, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const docs: Record<string, { title: string; body: string[] }> = {
  "aviso-legal": {
    title: "Aviso legal",
    body: [
      "Este texto es un contenido provisional. GRANADAte facilitará la información legal definitiva (titularidad del sitio, datos fiscales y condiciones de uso) para su publicación.",
    ],
  },
  privacidad: {
    title: "Política de privacidad",
    body: [
      "Este texto es un contenido provisional. Aquí se detallará el tratamiento de los datos facilitados a través de los formularios de contacto, su finalidad y los derechos de las personas usuarias.",
    ],
  },
  cookies: {
    title: "Política de cookies",
    body: [
      "Este texto es un contenido provisional. Aquí se detallarán las cookies utilizadas en el sitio y la forma de gestionarlas.",
    ],
  },
};

export const Route = createFileRoute("/legal/$doc")({
  loader: ({ params }) => {
    const doc = docs[params.doc];
    if (!doc) throw notFound();
    return doc;
  },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Legal"} | GRANADAte` },
      {
        name: "description",
        content: `${loaderData?.title ?? "Información legal"} de GRANADAte, eventos y viajes en Granada.`,
      },
      { property: "og:title", content: `${loaderData?.title ?? "Legal"} | GRANADAte` },
      { property: "og:description", content: "Información legal de GRANADAte." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/legal/${params.doc}` },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: `/legal/${params.doc}` }],
  }),
  component: LegalPage,
});

function LegalPage() {
  const doc = Route.useLoaderData();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-40 md:px-10">
        <h1 className="text-4xl md:text-5xl">{doc.title}</h1>
        {doc.body.map((p: string) => (
          <p key={p} className="mt-6 leading-relaxed text-muted-foreground">
            {p}
          </p>
        ))}
      </main>
      <Footer />
    </>
  );
}