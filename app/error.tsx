"use client";

import { useEffect } from "react";

import { ErrorView } from "@/components/errors/error-view";
import { isDebugUi } from "@/lib/debug";

// Boundary base de la app. El detalle técnico NUNCA se muestra al usuario:
// va al logger del servidor (y a Sentry cuando se integre) correlacionado por requestId.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // El log de servidor ya registró el detalle; aquí solo se reporta el digest.
    // Sentry.captureException(error) entra con la integración de observabilidad.
  }, [error]);

  return (
    <ErrorView
      eyebrow="Algo falló"
      title="Se nos cayó algo de este lado"
      message="No pudimos cargar esta sección. Intenta de nuevo; si sigue igual, escríbenos por soporte."
      tone="critical"
      onRetry={reset}
      retryLabel="Intentar de nuevo"
      action={{ label: "Ver inicio", href: "/" }}
      requestId={isDebugUi() ? error.digest : undefined}
    />
  );
}
