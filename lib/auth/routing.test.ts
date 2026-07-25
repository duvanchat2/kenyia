import { describe, expect, it } from "vitest";

import { decideRoute, homeForRole, isAdminPath, isClientPath } from "./routing";
import type { Session } from "./session";

const client: Session = { userId: "u-1", role: "client", tenantId: "t-1" };
const admin: Session = { userId: "u-2", role: "admin" };

describe("homeForRole", () => {
  it("routes each role to its layer (§7.1)", () => {
    expect(homeForRole("client")).toBe("/home");
    expect(homeForRole("admin")).toBe("/gestion");
  });
});

describe("path matchers", () => {
  it("recognises client routes without a Biblioteca entry (§7.2)", () => {
    expect(isClientPath("/home")).toBe(true);
    expect(isClientPath("/sops")).toBe(true);
    expect(isClientPath("/entregables/e-1")).toBe(true);
    expect(isClientPath("/biblioteca")).toBe(false);
  });

  it("recognises gestion routes", () => {
    expect(isAdminPath("/gestion")).toBe(true);
    expect(isAdminPath("/gestion/kanban")).toBe(true);
    expect(isAdminPath("/gestionar")).toBe(false);
  });
});

describe("decideRoute", () => {
  it("lets anonymous visitors reach public paths", () => {
    expect(decideRoute("/login", null)).toEqual({ type: "next" });
    expect(decideRoute("/", null)).toEqual({ type: "next" });
  });

  it("sends anonymous visitors of protected paths to login", () => {
    expect(decideRoute("/home", null)).toEqual({
      type: "redirect",
      to: "/login",
      reason: "unauthenticated",
    });
  });

  it("keeps a client out of the gestion layer", () => {
    expect(decideRoute("/gestion/kanban", client)).toEqual({
      type: "redirect",
      to: "/home",
      reason: "forbidden",
    });
  });

  it("lets an admin into the gestion layer", () => {
    expect(decideRoute("/gestion", admin)).toEqual({ type: "next" });
  });

  it('lets an admin browse the client portal ("Ver como cliente")', () => {
    expect(decideRoute("/home", admin)).toEqual({ type: "next" });
  });

  it("lets a client into their own layer", () => {
    expect(decideRoute("/sops", client)).toEqual({ type: "next" });
  });
});
