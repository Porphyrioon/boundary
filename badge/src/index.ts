export interface Env {
  BADGE_HITS: KVNamespace;
}

const BADGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="130" height="20" role="img" aria-label="边界: Protected">
  <title>边界: Protected</title>
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <clipPath id="r"><rect width="130" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="44" height="20" fill="#555"/>
    <rect x="44" width="86" height="20" fill="#4c8eff"/>
    <rect width="130" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11">
    <text x="22" y="15" fill="#010101" fill-opacity=".3">边界</text>
    <text x="22" y="14">边界</text>
    <text x="87" y="15" fill="#010101" fill-opacity=".3">Protected</text>
    <text x="87" y="14">Protected</text>
  </g>
</svg>`;

async function incrementHits(env: Env): Promise<void> {
  const current = Number(await env.BADGE_HITS.get("total"));
  const next = Number.isFinite(current) ? current + 1 : 1;
  await env.BADGE_HITS.put("total", String(next));
}

export default {
  fetch(_request: Request, env: Env, ctx: ExecutionContext): Response {
    ctx.waitUntil(incrementHits(env));

    return new Response(BADGE_SVG, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};
