// Refreshes content/commits.json: how many commits were pushed since SINCE on GitHub (public
// repositories) and on GitLab (push events of the token's own account, private projects included).
// The deploy workflow runs this before every build and once a day, so the figure under "In numbers"
// stays current. A source that fails, or has no token, keeps its last committed value: the build
// never breaks and never shows zero.
//
//   GITLAB_TOKEN  personal access token with the read_user scope only (it cannot read code)
//   GITHUB_TOKEN  optional; only lifts the search rate limit
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FILE = "content/commits.json";
/**
 * First day counted: the start of the Software Engineer role, which the labels call "since 2022".
 * GitLab drops activity older than 3 years. The GitLab pushes begin in June 2026, so nothing is
 * lost before June 2029; after that the GitLab part needs a stored baseline.
 */
export const SINCE = "2022-10-01";
const GITHUB_USER = "mardiansyahgunting168";
const GITLAB_API = "https://gitlab.com/api/v4";
const MAX_PAGES = 400;

/** Commits in branch pushes; deleted branches and tag pushes do not count. */
export function countPushed(events) {
  let total = 0;
  for (const e of events) {
    const p = e?.push_data;
    if (p && p.ref_type === "branch" && p.action !== "removed") total += Number(p.commit_count) || 0;
  }
  return total;
}

/** The rel="next" URL of a Link header, or null on the last page. */
export function nextLink(header) {
  return /<([^>]+)>;\s*rel="next"/.exec(header ?? "")?.[1] ?? null;
}

/** The day before `date` (YYYY-MM-DD): GitLab's `after` excludes the day it names. */
export function dayBefore(date) {
  return new Date(Date.parse(`${date}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
}

async function github() {
  const q = encodeURIComponent(`author:${GITHUB_USER} author-date:>=${SINCE}`);
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-commit-count" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/search/commits?q=${q}&per_page=1`, { headers });
  if (!res.ok) throw new Error(`GitHub search answered ${res.status}`);
  const body = await res.json();
  if (body.incomplete_results || !Number.isInteger(body.total_count)) throw new Error("GitHub search was incomplete");
  return body.total_count;
}

async function gitlab(token) {
  let url = `${GITLAB_API}/events?action=pushed&after=${dayBefore(SINCE)}&sort=asc&per_page=100`;
  let total = 0;
  for (let page = 0; url; page++) {
    if (page >= MAX_PAGES) throw new Error("GitLab events: too many pages");
    // the token only ever goes to gitlab.com, whatever the Link header says
    if (new URL(url).origin !== new URL(GITLAB_API).origin) throw new Error("GitLab events: next page points elsewhere");
    const res = await fetch(url, { headers: { "PRIVATE-TOKEN": token } });
    if (!res.ok) throw new Error(`GitLab events answered ${res.status}`);
    total += countPushed(await res.json());
    url = nextLink(res.headers.get("link"));
  }
  // no pushes at all means the token sees nothing, not that nothing was pushed
  if (total === 0) throw new Error("GitLab events: no pushes found");
  return total;
}

async function main() {
  const data = JSON.parse(await readFile(FILE, "utf8"));
  let fresh = false;
  const refresh = async (key, read) => {
    try {
      data[key] = await read();
      fresh = true;
      console.log(`${key}: ${data[key]}`);
    } catch (e) {
      console.warn(`${key}: kept ${data[key]} (${e.message})`);
    }
  };
  await refresh("github", github);
  const token = process.env.GITLAB_TOKEN;
  if (token) await refresh("gitlab", () => gitlab(token));
  else console.warn(`gitlab: kept ${data.gitlab} (no GITLAB_TOKEN)`);
  if (fresh) data.updated = new Date().toISOString().slice(0, 10);
  data.since = SINCE;
  await writeFile(FILE, `${JSON.stringify(data, null, 2)}\n`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
