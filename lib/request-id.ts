// requestId propagado (PRD-00 §4): el middleware lo genera/reenvía en el header
// x-request-id; server components y actions lo leen con getRequestId().
import { headers } from "next/headers";

export const REQUEST_ID_HEADER = "x-request-id";

export function newRequestId(): string {
  return crypto.randomUUID();
}

export async function getRequestId(): Promise<string> {
  const h = await headers();
  return h.get(REQUEST_ID_HEADER) ?? newRequestId();
}
