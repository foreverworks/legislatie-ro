import { describe, expect, it } from "vitest";
import { bearer, decide, forwardHeaders, sameSecret, USER_AGENT } from "../src/policy";

const secret = "s3cret-token";
const at = (path: string) => new URL("https://legislatie-egress.example.workers.dev" + path);

describe("decide", () => {
  it("refuses a request without the token, before anything else", () => {
    expect(decide("GET", at("/Public/DetaliiDocument/1"), "", secret)).toMatchObject({ kind: "deny", status: 401 });
    expect(decide("GET", at("/Public/DetaliiDocument/1"), "wrong", secret)).toMatchObject({ kind: "deny", status: 401 });
  });

  it("refuses everyone when no secret is configured", () => {
    expect(decide("GET", at("/Public/DetaliiDocument/1"), "", "")).toMatchObject({ kind: "deny", status: 401 });
  });

  it("forwards a document page, and its printable form, to the portal", () => {
    expect(decide("GET", at("/Public/DetaliiDocument/171282"), secret, secret)).toEqual({
      kind: "forward",
      url: "https://legislatie.just.ro/Public/DetaliiDocument/171282",
    });
    expect(decide("GET", at("/Public/DetaliiDocumentAfis/171282"), secret, secret)).toMatchObject({ kind: "forward" });
  });

  it("forwards the SOAP service on POST only", () => {
    expect(decide("POST", at("/apiws/FreeWebService.svc/SOAP"), secret, secret)).toEqual({
      kind: "forward",
      url: "https://legislatie.just.ro/apiws/FreeWebService.svc/SOAP",
    });
    expect(decide("GET", at("/apiws/FreeWebService.svc/SOAP"), secret, secret)).toMatchObject({ status: 405 });
  });

  it("refuses other paths, other methods and query strings", () => {
    expect(decide("GET", at("/"), secret, secret)).toMatchObject({ status: 404 });
    expect(decide("GET", at("/Public/DetaliiDocument/abc"), secret, secret)).toMatchObject({ status: 404 });
    expect(decide("GET", at("/Public/DetaliiDocument/1/../../admin"), secret, secret)).toMatchObject({ status: 404 });
    expect(decide("POST", at("/Public/DetaliiDocument/1"), secret, secret)).toMatchObject({ status: 405 });
    expect(decide("GET", at("/Public/DetaliiDocument/1?x=1"), secret, secret)).toMatchObject({ status: 403 });
  });

  it("answers /__where for a caller with the token", () => {
    expect(decide("GET", at("/__where"), secret, secret)).toEqual({ kind: "where" });
  });
});

describe("helpers", () => {
  it("reads a bearer token", () => {
    expect(bearer("Bearer abc")).toBe("abc");
    expect(bearer("Basic abc")).toBe("");
    expect(bearer(null)).toBe("");
  });

  it("compares secrets exactly", () => {
    expect(sameSecret("abc", "abc")).toBe(true);
    expect(sameSecret("abd", "abc")).toBe(false);
    expect(sameSecret("abcd", "abc")).toBe(false);
    expect(sameSecret("ab", "abc")).toBe(false);
  });

  it("sends a fixed agent and only the SOAP headers, never the caller's token", () => {
    const out = forwardHeaders(new Headers({ authorization: "Bearer x", "content-type": "text/xml", soapaction: "a", cookie: "c" }));
    expect(out.get("user-agent")).toBe(USER_AGENT);
    expect(out.get("content-type")).toBe("text/xml");
    expect(out.get("soapaction")).toBe("a");
    expect(out.get("authorization")).toBeNull();
    expect(out.get("cookie")).toBeNull();
  });
});
