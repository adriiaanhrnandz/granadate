import { Reveal } from "@/components/Reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  alt,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  alt?: string;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-cocoa">
      {image && (
        <img
          src={image}
          alt={alt ?? ""}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/50 to-cocoa/20" />
      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-16 pt-40 md:px-10 md:pb-24">
        <Reveal>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-cream md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75">{intro}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}