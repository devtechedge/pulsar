import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { buildCsp } from "./csp.ts";

describe("buildCsp", () => {
  it("omits unsafe-eval from production", () => {
    const csp = buildCsp(false);
    assert.doesNotMatch(csp, /unsafe-eval/);
    assert.doesNotMatch(csp, /frame-ancestors/);
    assert.ok(csp.includes("object-src 'none'"));
  });

  it("allows React dev eval only in development", () => {
    assert.ok(buildCsp(true).includes("'unsafe-eval'"));
  });

  it("allows the Base RPC and WalletConnect endpoints", () => {
    const csp = buildCsp(false);
    const connectSrc =
      csp
        .split(";")
        .map((d) => d.trim())
        .find((d) => d.startsWith("connect-src ")) ?? "";
    assert.equal(
      connectSrc,
      "connect-src 'self' https://mainnet.base.org https://sepolia.base.org https://*.walletconnect.com wss://*.walletconnect.com"
    );
  });
});
