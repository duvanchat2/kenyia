// Vista base de error (PRD-00 §4) con el sistema visual §4: dark only, glow bajo.
// Rojo coral #ef4444 SOLO para crítico; el estado "no encontrado" usa gris cálido.
// Presentacional puro: la usan tanto `not-found.tsx` (server) como `error.tsx` (client).
import Link from "next/link";

type ErrorViewProps = {
  eyebrow: string;
  title: string;
  /** Mensaje al usuario: español warm-tech, sin detalles técnicos. */
  message: string;
  /** Solo se pinta si DEBUG_UI está activo (nunca en producción). */
  requestId?: string;
  tone?: "critical" | "neutral";
  action?: { label: string; href: string };
  onRetry?: () => void;
  retryLabel?: string;
};

export function ErrorView({
  eyebrow,
  title,
  message,
  requestId,
  tone = "neutral",
  action,
  onRetry,
  retryLabel = "Continuar",
}: ErrorViewProps) {
  const accent = tone === "critical" ? "#ef4444" : "#a193b8";

  return (
    <main className="flex min-h-screen flex-1 items-center justify-center px-6">
      <div
        className="relative w-full max-w-md rounded-[14px] border border-white/10 bg-[#0d0d18] p-8"
        style={{ borderLeft: `3px solid ${accent}` }}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
          {eyebrow}
        </p>
        <h1 className="mt-3 text-2xl font-bold text-white">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-[#a193b8]">{message}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-[9px] bg-[#22d3ee] px-4 py-2 text-sm font-medium text-[#050510] transition-opacity hover:opacity-90"
            >
              {retryLabel}
            </button>
          ) : null}
          {action ? (
            <Link
              href={action.href}
              className="rounded-[9px] border border-white/12 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#151525]"
            >
              {action.label}
            </Link>
          ) : null}
        </div>

        {requestId ? (
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f6685]">
            request id · {requestId}
          </p>
        ) : null}
      </div>
    </main>
  );
}
