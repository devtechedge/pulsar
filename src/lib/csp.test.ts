import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { buildCsp } from "./csp.ts";

describe("buildCsp", () => {
  it("omits unsafe-eval from production", () => {
    const csp = buildCsp(false);
    assert.doesNotMatch(csp, /unsafe-eval/);
    assert.ok(csp.includes("frame-ancestors 'none'"));
    assert.ok(csp.includes("object-src 'none'"));
  });

  it("allows React dev eval only in development", () => {
    assert.ok(buildCsp(true).includes("'unsafe-eval'"));
  });

  it("allows the Base RPC and WalletConnect endpoints", () => {
    const csp = buildCsp(false);
    assert.ok(csp.includes("https://mainnet.base.org"));
    assert.ok(csp.includes("https://sepolia.base.org"));
    assert.ok(csp.includes("wss://*.walletconnect.com"));
  });
});
