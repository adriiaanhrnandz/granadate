import { useState, type FormEvent } from "react";
import { CtaButton } from "@/components/Cta";

const field =
  "w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";
const labelCls = "eyebrow block";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

export function LeadForm({
  tipo: tipoInicial = "evento",
  lockTipo = false,
}: {
  tipo?: "evento" | "viaje";
  lockTipo?: boolean;
}) {
  const [tipo, setTipo] = useState<"evento" | "viaje">(tipoInicial);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nombre = String(data.get("nombre") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telefono = String(data.get("telefono") ?? "").trim();
    if (!nombre || nombre.length > 100) return setError("Indícanos tu nombre.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 255)
      return setError("Revisa tu email.");
    if (!telefono || telefono.length > 30) return setError("Indícanos un teléfono de contacto.");
    if (!data.get("privacidad")) return setError("Debes aceptar la política de privacidad.");
    setError(null);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-border bg-cream p-10 text-center md:p-16">
        <p className="eyebrow">Solicitud enviada</p>
        <h3 className="mt-4 text-3xl md:text-4xl">Gracias.</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Hemos recibido tu solicitud y nos pondremos en contacto contigo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {!lockTipo && (
        <fieldset>
          <legend className="eyebrow">¿Qué quieres organizar?</legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:inline-grid sm:grid-cols-2">
            {(
              [
                ["evento", "Un evento"],
                ["viaje", "Un viaje"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setTipo(value)}
                aria-pressed={tipo === value}
                className={`border px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${
                  tipo === value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <input type="hidden" name="tipoSolicitud" value={tipo} />

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Nombre">
          <input name="nombre" maxLength={100} className={field} placeholder="Tu nombre" />
        </Field>
        <Field label="Teléfono">
          <input name="telefono" maxLength={30} className={field} placeholder="600 000 000" />
        </Field>
        <Field label="Email">
          <input name="email" type="email" maxLength={255} className={field} placeholder="tu@email.com" />
        </Field>

        {tipo === "evento" ? (
          <>
            <Field label="Tipo de evento">
              <select name="tipoEvento" className={field} defaultValue="Boda">
                <option>Boda</option>
                <option>Comunión</option>
                <option>Celebración privada</option>
                <option>Evento de empresa</option>
                <option>Otro</option>
              </select>
            </Field>
            <Field label="Fecha">
              <input name="fecha" type="date" className={field} />
            </Field>
            <Field label="Nº aproximado de invitados">
              <input name="invitados" inputMode="numeric" maxLength={6} className={field} placeholder="120" />
            </Field>
            <Field label="¿Qué necesitas?">
              <input
                name="necesidades"
                maxLength={200}
                className={field}
                placeholder="Organización, decoración, candy bar…"
              />
            </Field>
            <Field label="Presupuesto aproximado (opcional)">
              <input name="presupuesto" maxLength={60} className={field} placeholder="Opcional" />
            </Field>
          </>
        ) : (
          <>
            <Field label="Destino / idea de viaje">
              <input name="destino" maxLength={120} className={field} placeholder="Lo que tengáis en mente" />
            </Field>
            <Field label="Fecha aproximada">
              <input name="fecha" type="date" className={field} />
            </Field>
            <Field label="Duración">
              <input name="duracion" maxLength={60} className={field} placeholder="10 días" />
            </Field>
            <Field label="Número de viajeros">
              <input name="viajeros" inputMode="numeric" maxLength={4} className={field} placeholder="2" />
            </Field>
            <Field label="Tipo de viaje">
              <select name="tipoViaje" className={field} defaultValue="Luna de miel">
                <option>Luna de miel</option>
                <option>Islas / destinos exóticos</option>
                <option>Safari</option>
                <option>Crucero</option>
                <option>Viaje personalizado</option>
              </select>
            </Field>
            <Field label="Presupuesto aproximado">
              <input name="presupuesto" maxLength={60} className={field} placeholder="Opcional" />
            </Field>
          </>
        )}
      </div>

      <Field label={tipo === "evento" ? "Cuéntanos tu idea" : "Cuéntanos qué tienes en mente"}>
        <textarea name="mensaje" rows={4} maxLength={1500} className={`${field} resize-none`} />
      </Field>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="whatsapp" className="mt-1 accent-[oklch(0.62_0.16_48)]" />
        Prefiero que me contactéis por WhatsApp
      </label>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="privacidad" className="mt-1 accent-[oklch(0.62_0.16_48)]" />
        He leído y acepto la política de privacidad.
      </label>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <CtaButton type="submit">
        {tipo === "evento" ? "Solicitar propuesta" : "Quiero preparar mi viaje"}
      </CtaButton>
    </form>
  );
}