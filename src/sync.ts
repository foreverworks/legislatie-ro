// Commits the portal's new consolidations: one commit per consolidation, oldest first, dated with
// the day it came into force. It reads the portal with the legislatie parser of
// foreverworks/mcps (servers/legislatie) as a library, through the egress Worker.
//
// The commits wait for the parser to land on foreverworks/mcps main (foreverworks/mcps#50).
// Until then this only proves the path: where the Worker ran, and that the portal answers
// through it. LEGISLATIE_BASE_URL and LEGISLATIE_PROXY_TOKEN name the Worker.

const base = process.env.LEGISLATIE_BASE_URL?.replace(/\/+$/, "");
const token = process.env.LEGISLATIE_PROXY_TOKEN;

/** The Fiscal Code's page (Law 227/2015), a large page that always exists. */
const PROBE_DOCUMENT = 171282;

async function probe(): Promise<void> {
  if (!base || !token) {
    console.log("sync: no LEGISLATIE_BASE_URL or LEGISLATIE_PROXY_TOKEN; skipping the portal probe");
    return;
  }
  const headers = { authorization: `Bearer ${token}` };
  const where = await fetch(`${base}/__where`, { headers });
  if (!where.ok) throw new Error(`egress Worker /__where: HTTP ${where.status}`);
  console.log("egress Worker:", JSON.stringify(await where.json()));
  const started = Date.now();
  const page = await fetch(`${base}/Public/DetaliiDocument/${PROBE_DOCUMENT}`, { headers });
  const body = await page.text();
  console.log(`portal through the Worker: HTTP ${page.status}, ${body.length} characters, ${Date.now() - started} ms`);
  if (!page.ok || !/codul fiscal/i.test(body)) throw new Error("the portal did not serve the Fiscal Code through the Worker");
}

await probe();
console.log("sync: commits wait for the legislatie parser (foreverworks/mcps#50); nothing committed");
