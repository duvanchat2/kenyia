import { afterEach, describe, expect, it, vi } from "vitest";

import { isDebugUi } from "./debug";

const originalDebug = process.env.NEXT_PUBLIC_DEBUG_UI;

afterEach(() => {
  process.env.NEXT_PUBLIC_DEBUG_UI = originalDebug;
  vi.unstubAllEnvs();
});

describe("isDebugUi", () => {
  it("is off by default", () => {
    delete process.env.NEXT_PUBLIC_DEBUG_UI;
    expect(isDebugUi()).toBe(false);
  });

  it("is on in development when the flag is set", () => {
    vi.stubEnv("NODE_ENV", "development");
    process.env.NEXT_PUBLIC_DEBUG_UI = "true";
    expect(isDebugUi()).toBe(true);
  });

  it("never exposes debug data in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    process.env.NEXT_PUBLIC_DEBUG_UI = "true";
    expect(isDebugUi()).toBe(false);
  });
});
