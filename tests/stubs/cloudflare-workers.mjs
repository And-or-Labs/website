// Node has no `cloudflare:workers`. Routes read secrets from its `env`, so the
// tests hand them a plain mutable object and set keys per case.
export const env = {};
