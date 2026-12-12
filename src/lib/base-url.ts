const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const withBase = (u: string) => (/^\/(?!\/)/.test(u) ? `${BASE}${u}` : u);
