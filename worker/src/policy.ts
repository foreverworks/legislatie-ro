// What the proxy lets through, as pure functions over the incoming request.

export const PORTAL_ORIGIN = "https://legislatie.just.ro";

/** The portal answers curl's default agent with 403; every forwarded call carries this one. */
export const USER_AGENT = "legislatie-ro-mirror/1.0 (+https://github.com/foreverworks/legislatie-ro)";

const DOCUMENT_PAGE = /^\/Public\/DetaliiDocument(?:Afis)?\/\d{1,9}$/;
const SOAP_PATH = "/apiws/FreeWebService.svc/SOAP";

export type Decision =
  | { kind: "forward"; url: string }
  | { kind: "where" }
  | { kind: "deny"; status: 401 | 403 | 404 | 405; reason: string };

/** Compares two strings in time that depends only on their lengths. */
export function sameSecret(given: string, expected: string): boolean {
  if (expected.length === 0) return false;
  const a = new TextEncoder().encode(given);
  const b = new TextEncoder().encode(expected);
  let diff = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) diff |= (a[i] ?? 0) ^ b[i]!;
  return diff === 0;
}

export function bearer(header: string | null): string {
  const match = /^Bearer (\S+)$/.exec(header ?? "");
  return match ? match[1]! : "";
}

/**
 * Decides one request: only the consolidated document pages (GET) and the SOAP service (POST)
 * reach the portal, and only with the proxy's token. `/__where` reports where the Worker ran.
 */
export function decide(method: string, url: URL, token: string, secret: string): Decision {
  if (!sameSecret(token, secret)) return { kind: "deny", status: 401, reason: "missing or wrong token" };
  if (url.pathname === "/__where" && method === "GET") return { kind: "where" };
  if (DOCUMENT_PAGE.test(url.pathname)) {
    if (method !== "GET") return { kind: "deny", status: 405, reason: "document pages are GET only" };
    if (url.search !== "") return { kind: "deny", status: 403, reason: "no query string on document pages" };
    return { kind: "forward", url: PORTAL_ORIGIN + url.pathname };
  }
  if (url.pathname === SOAP_PATH) {
    if (method !== "POST") return { kind: "deny", status: 405, reason: "the SOAP service is POST only" };
    return { kind: "forward", url: PORTAL_ORIGIN + SOAP_PATH };
  }
  return { kind: "deny", status: 404, reason: "only document pages and the SOAP service are proxied" };
}

/** The request headers sent on to the portal: a fixed agent, and only what SOAP needs. */
export function forwardHeaders(incoming: Headers): Headers {
  const out = new Headers({ "user-agent": USER_AGENT, accept: incoming.get("accept") ?? "*/*" });
  for (const name of ["content-type", "soapaction"]) {
    const value = incoming.get(name);
    if (value !== null) out.set(name, value);
  }
  return out;
}
