import { ErrorView } from "@/components/errors/error-view";

// Base para toda la app. Los route groups (cliente)/(gestion) añaden el suyo
// en sus PRs (03 y 16) reutilizando este mismo componente.
export default function NotFound() {
  return (
    <ErrorView
      eyebrow="Error 404"
      title="No encontramos esta página"
      message="La ruta que buscas no existe o cambió de lugar. Vuelve al inicio y sigue desde ahí."
      action={{ label: "Ver inicio", href: "/" }}
    />
  );
}
