// Flag DEBUG_UI (PRD-00 §4): muestra el requestId en las pantallas de error.
// Solo en desarrollo — en producción nunca se exponen detalles técnicos al usuario.
export function isDebugUi(): boolean {
  return process.env.NEXT_PUBLIC_DEBUG_UI === "true" && process.env.NODE_ENV !== "production";
}
