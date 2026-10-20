import { checkEnv } from "@/src/env";
import { setupRequiredResponse } from "@/src/setup-page";

// Runs before any page renders, so a misconfigured deployment never renders or leaks page content.
export function proxy() {
  const result = checkEnv();
  return result.ok ? undefined : setupRequiredResponse(result.problems);
}

// Static files skip the proxy: on Vercel every proxied request is a function invocation.
// Listed extensions only; a generic ".*\..*" rule would also skip .rsc and prefetch requests, which must stay gated.
export const config = {
  matcher: [
    "/((?!_next/static/|_next/image|rt/|.*\\.(?:ico|svg|png|jpe?g|gif|webp|avif|woff2?|wasm|tar|br|gz|zst|bin)$|robots\\.txt$).*)",
  ],
};
