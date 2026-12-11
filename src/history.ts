// The git history of codes/ as article versions: each version of an article file, from the
// commit that wrote it to the commit that changed or removed it. Commits carry the in-force date
// of their consolidation as their author date, so a version's validity is read from the history.

export type Change = { status: "A" | "M" | "D"; path: string; blob: string };
export type Commit = { sha: string; date: string; changes: Change[] };

export interface Version {
  path: string;
  blob: string;
  validFrom: string;
  validTo: string | null;
  commit: string;
}

const ARTICLE = /^codes\/[^/]+\/art-[^/]+\.md$/;
const ZERO = /^0+$/;

/**
 * Reads `git log --reverse --no-renames --raw --no-abbrev --date=short --format=%x01%H%x09%ad`.
 * Only article files count; index.md and anything else outside codes/<code>/art-*.md is skipped.
 */
export function parseRawLog(log: string): Commit[] {
  const commits: Commit[] = [];
  for (const block of log.split("\x01").slice(1)) {
    const [head, ...lines] = block.split("\n");
    const [sha, date] = head!.split("\t");
    if (!sha || !date) throw new Error(`bad commit line: ${head}`);
    const changes: Change[] = [];
    for (const line of lines) {
      if (!line.startsWith(":")) continue;
      const [meta, path] = line.split("\t");
      const fields = meta!.split(" ");
      const status = fields[4]!.charAt(0);
      if (!path || !ARTICLE.test(path)) continue;
      if (status !== "A" && status !== "M" && status !== "D") throw new Error(`unexpected status ${status} for ${path}`);
      const blob = status === "D" ? fields[2]! : fields[3]!;
      if (ZERO.test(blob)) throw new Error(`no blob for ${path}`);
      changes.push({ status, path, blob });
    }
    commits.push({ sha, date, changes });
  }
  return commits;
}

/** Folds the commits, oldest first, into versions: a change closes the open version and opens the next. */
export function versions(commits: Commit[]): Version[] {
  const open = new Map<string, Version>();
  const done: Version[] = [];
  for (const c of commits) {
    for (const ch of c.changes) {
      const current = open.get(ch.path);
      if (current) {
        current.validTo = c.date;
        done.push(current);
        open.delete(ch.path);
      }
      if (ch.status !== "D") open.set(ch.path, { path: ch.path, blob: ch.blob, validFrom: c.date, validTo: null, commit: c.sha });
    }
  }
  return [...done, ...open.values()];
}
