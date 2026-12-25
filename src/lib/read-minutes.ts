// Reading time at 230 words a minute, never below one minute.
export const readMinutes = (body: string | undefined) => Math.max(1, Math.round((body ?? "").split(/\s+/).filter(Boolean).length / 230));
