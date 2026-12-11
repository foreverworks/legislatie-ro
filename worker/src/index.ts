// An egress proxy for legislatie.just.ro, which refuses GitHub's hosted runners.
// It runs in the EU (see wrangler.jsonc, placement), takes a bearer token, and forwards only
// the consolidated document pages and the public SOAP service, under its own rate limit.

import { bearer, decide, forwardHeaders } from "./policy";

interface Env {
  PROXY_TOKEN: string;
  LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MAX_BODY = 64 * 1024;

function text(status: number, body: string): Response {
  return new Response(body + "\n", { status, headers: { "content-type": "text/plain; charset=utf-8" } });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const decision = decide(request.method, url, bearer(request.headers.get("authorization")), env.PROXY_TOKEN ?? "");
    if (decision.kind === "deny") return text(decision.status, decision.reason);

    if (decision.kind === "where") {
      // Where this request ran, and where its outbound fetches leave from.
      const trace = await fetch("https://www.cloudflare.com/cdn-cgi/trace").then((r) => r.text());
      const egress = Object.fromEntries(
        trace.split("\n").filter((l) => l.includes("=")).map((l) => l.split("=", 2) as [string, string]),
      );
      const cf = (request as unknown as { cf?: { colo?: string; country?: string } }).cf;
      return Response.json({ inbound_colo: cf?.colo, caller_country: cf?.country, egress_colo: egress.colo, egress_loc: egress.loc });
    }

    const { success } = await env.LIMITER.limit({ key: "portal" });
    if (!success) return new Response("rate limited\n", { status: 429, headers: { "retry-after": "10" } });

    let body: ArrayBuffer | undefined;
    if (request.method === "POST") {
      body = await request.arrayBuffer();
      if (body.byteLength > MAX_BODY) return text(413, "request body too large");
    }

    const upstream = await fetch(decision.url, { method: request.method, headers: forwardHeaders(request.headers), body, redirect: "manual" });
    const headers = new Headers();
    for (const name of ["content-type", "content-length", "last-modified", "etag"]) {
      const value = upstream.headers.get(name);
      if (value !== null) headers.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
