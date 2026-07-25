import { Writable } from "node:stream";

import { describe, expect, it } from "vitest";

import { createLogger, logWith } from "./logger";

function captureLogs() {
  const lines: string[] = [];
  const stream = new Writable({
    write(chunk, _encoding, callback) {
      lines.push(String(chunk));
      callback();
    },
  });
  return { lines, stream };
}

describe("logger", () => {
  it("emits structured JSON with an ISO timestamp and no pid/hostname", () => {
    const { lines, stream } = captureLogs();
    const log = createLogger(stream, "info");

    log.info({ event: "sop_unlock" }, "SOP desbloqueado");

    const record = JSON.parse(lines[0]);
    expect(record.event).toBe("sop_unlock");
    expect(record.msg).toBe("SOP desbloqueado");
    expect(record.time).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    expect(record.pid).toBeUndefined();
    expect(record.hostname).toBeUndefined();
  });

  it("carries requestId, tenantId and userId through the child logger", () => {
    const { lines, stream } = captureLogs();
    const log = logWith(
      { requestId: "req-1", tenantId: "tenant-1", userId: "user-1" },
      createLogger(stream, "info"),
    );

    log.warn({ event: "auth_redirect" }, "Acceso redirigido");

    const record = JSON.parse(lines[0]);
    expect(record).toMatchObject({
      requestId: "req-1",
      tenantId: "tenant-1",
      userId: "user-1",
      event: "auth_redirect",
      level: 40,
    });
  });
});
