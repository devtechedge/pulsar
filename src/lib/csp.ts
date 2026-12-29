/**
 * Document-level CSP for the static GitHub Pages deploy.
 * GitHub Pages cannot emit custom response headers, so the policy is meta-only.
 * Custom RPC origins added later must be appended to connect-src here.
 */
export function buildCsp(isDev: boolean): string {
  const devEval = isDev ? " 'unsafe-eval'" : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${devEval}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data: blob:",
    "connect-src 'self' https://mainnet.base.org https://sepolia.base.org https://*.walletconnect.com wss://*.walletconnect.com",
    "frame-src 'self' https://*.walletconnect.com",
    "form-action 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}
