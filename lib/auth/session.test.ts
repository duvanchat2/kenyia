import { describe, expect, it } from "vitest";

import { parseSession, serializeSession, type Session } from "./session";

describe("parseSession", () => {
  it("parses a valid client session with its tenant", () => {
    const session: Session = { userId: "u-1", role: "client", tenantId: "t-1" };
    expect(parseSession(serializeSession(session))).toEqual(session);
  });

  it("parses an internal session without tenant (users.tenant_id NULL)", () => {
    expect(parseSession('{"userId":"u-2","role":"admin"}')).toEqual({
      userId: "u-2",
      role: "admin",
    });
  });

  it("returns null when the cookie is missing", () => {
    expect(parseSession(undefined)).toBeNull();
    expect(parseSession("")).toBeNull();
  });

  it("returns null for malformed JSON instead of throwing", () => {
    expect(parseSession("{not-json")).toBeNull();
  });

  it("rejects unknown roles — v1 only has client and admin (§7.9)", () => {
    expect(parseSession('{"userId":"u-3","role":"operator"}')).toBeNull();
    expect(parseSession('{"userId":"u-4","role":"K1"}')).toBeNull();
  });

  it("rejects sessions without a userId", () => {
    expect(parseSession('{"role":"admin"}')).toBeNull();
    expect(parseSession('{"userId":"","role":"admin"}')).toBeNull();
  });
});
