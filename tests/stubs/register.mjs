// Resolve the Workers runtime module to the stub so Worker routes can be unit
// tested under plain `node --test` without wrangler or miniflare.
import { registerHooks } from "node:module";

const stub = new URL("./cloudflare-workers.mjs", import.meta.url).href;
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "cloudflare:workers") return { url: stub, shortCircuit: true };
    return next(specifier, context);
  },
});
