import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Hero({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  actions,
  scrollHint = true,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  actions?: ReactNode;
  scrollHint?: boolean;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth < 768) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = imgRef.current;
        if (!el) return;
        const y = Math.min(window.scrollY, 900) * 0.12;
        el.style.transform = `translate3d(0, ${y}px, 0) scale(1.08)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const step = () => `rv ${ready ? "rv-in" : "rv-up"}`;

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-cocoa">
      <img
        ref={imgRef}
        src={image}
        alt={alt}
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full scale-[1.08] object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa/90 via-cocoa/35 to-cocoa/45" />
      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-24 pt-40 md:px-10 md:pb-28">
        <p className={`${step()} eyebrow text-accent`} style={{ transitionDelay: "80ms" }}>
          {eyebrow}
        </p>
        <h1
          className={`${step()} mt-5 max-w-4xl text-[3rem] leading-[0.95] tracking-tight text-cream md:text-[5.5rem] lg:text-[6.5rem]`}
          style={{ transitionDelay: "220ms" }}
        >
          {title}
        </h1>
        <p
          className={`${step()} mt-6 max-w-lg text-base leading-relaxed text-cream/80 md:text-lg`}
          style={{ transitionDelay: "380ms" }}
        >
          {subtitle}
        </p>
        {actions && (
          <div
            className={`${step()} mt-10 flex flex-wrap gap-4`}
            style={{ transitionDelay: "520ms" }}
          >
            {actions}
          </div>
        )}
      </div>
      {scrollHint && (
        <div
          className={`${ready ? "opacity-100" : "opacity-0"} absolute bottom-6 left-1/2 hidden -translate-x-1/2 transition-opacity duration-1000 md:block`}
          aria-hidden="true"
        >
          <ChevronDown className="h-5 w-5 animate-bounce text-cream/60" />
        </div>
      )}
    </section>
  );
}
