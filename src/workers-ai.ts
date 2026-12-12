// BGE-M3 dense embeddings from Cloudflare Workers AI (@cf/baai/bge-m3), the model the fleet's rag
// embeds its questions with, so a question and these texts land in the same space.
// CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Workers AI Read) name the account.

export const WORKERS_AI_MODEL = "@cf/baai/bge-m3";
export const DIM = 1024;
const BATCH = 50;
const PARALLEL = 4;
const ATTEMPTS = 5;

/** A vector scaled to length 1, the way the dataset stores every vector. */
export function normalised(v: ArrayLike<number>): Float32Array {
  let sum = 0;
  for (let i = 0; i < v.length; i++) sum += v[i]! * v[i]!;
  const norm = Math.sqrt(sum);
  if (!(norm > 0)) throw new Error("a zero vector cannot be normalised");
  const out = new Float32Array(v.length);
  for (let i = 0; i < v.length; i++) out[i] = v[i]! / norm;
  return out;
}

/** The vectors of a Workers AI answer, checked against what was asked. */
export function vectorsOf(answer: unknown, asked: number): Float32Array[] {
  const a = answer as { success?: boolean; result?: { data?: number[][] }; errors?: unknown };
  if (!a.success || !Array.isArray(a.result?.data)) throw new Error(`Workers AI answered without vectors: ${JSON.stringify(a.errors ?? a).slice(0, 300)}`);
  const data = a.result.data;
  if (data.length !== asked) throw new Error(`Workers AI returned ${data.length} vectors for ${asked} texts`);
  return data.map((v) => {
    if (v.length !== DIM) throw new Error(`Workers AI returned a vector of ${v.length}, not ${DIM}`);
    return normalised(v);
  });
}

function credentials(): { account: string; token: string } {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!account || !token) throw new Error("set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Workers AI Read)");
  return { account, token };
}

async function run(texts: string[], c: { account: string; token: string }): Promise<Float32Array[]> {
  const url = `https://api.cloudflare.com/client/v4/accounts/${c.account}/ai/run/${WORKERS_AI_MODEL}`;
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { authorization: `Bearer ${c.token}`, "content-type": "application/json" },
        body: JSON.stringify({ text: texts }),
        signal: AbortSignal.timeout(120_000),
      });
      const body = await res.json().catch(() => ({ success: false, errors: [`HTTP ${res.status}, not JSON`] }));
      // A refused token or a bad request does not get better by asking again.
      // Nor does the account's daily allocation, which resets at 00:00 UTC.
      const spent = res.status === 429 && /daily .*allocation/i.test(JSON.stringify(body));
      if (spent || res.status === 400 || res.status === 401 || res.status === 403) throw Object.assign(new Error(`Workers AI HTTP ${res.status}: ${JSON.stringify(body).slice(0, 300)}`), { final: true });
      if (!res.ok) throw new Error(`Workers AI HTTP ${res.status}: ${JSON.stringify(body).slice(0, 300)}`);
      return vectorsOf(body, texts.length);
    } catch (e) {
      if ((e as { final?: boolean }).final || attempt >= ATTEMPTS) throw e;
      await new Promise((r) => setTimeout(r, 2 ** attempt * 1000));
    }
  }
}

/**
 * Embeds texts in batches, a few at a time, and calls `done` with each batch's vectors in order of
 * the texts given. Stops starting new batches once `stop()` says so.
 */
export async function embedAll(
  texts: readonly string[],
  done: (from: number, vectors: Float32Array[]) => void,
  stop: () => boolean = () => false,
): Promise<number> {
  const c = credentials();
  let next = 0;
  let embedded = 0;
  const worker = async () => {
    while (next < texts.length && !stop()) {
      const from = next;
      next += BATCH;
      const vectors = await run(texts.slice(from, from + BATCH), c);
      done(from, vectors);
      embedded += vectors.length;
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return embedded;
}

/** One text's vector, for a question. */
export async function embedOne(text: string): Promise<Float32Array> {
  return (await run([text], credentials()))[0]!;
}
