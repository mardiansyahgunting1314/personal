import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { countPushed, dayBefore, nextLink, SINCE } from "../../scripts/commits.mjs";

const push = (commit_count: number, ref_type = "branch", action = "pushed") => ({ action_name: "pushed to", push_data: { commit_count, ref_type, action } });

test("counts commits in branch pushes only", () => {
  expect(countPushed([push(3), push(1, "branch", "created"), push(5, "tag"), push(4, "branch", "removed"), { action_name: "joined" }, push(0)])).toBe(4);
  expect(countPushed([])).toBe(0);
});

test("follows the next page of a Link header, and stops on the last one", () => {
  const next = "https://gitlab.com/api/v4/events?action=pushed&page=2";
  expect(nextLink(`<https://gitlab.com/api/v4/events?page=1>; rel="first", <${next}>; rel="next"`)).toBe(next);
  expect(nextLink('<https://gitlab.com/api/v4/events?page=1>; rel="first"')).toBeNull();
  expect(nextLink(null)).toBeNull();
});

test("GitLab's `after` excludes the day it names, so the query starts one day earlier", () => {
  expect(dayBefore("2026-06-01")).toBe("2026-05-31");
  expect(dayBefore("2027-01-01")).toBe("2026-12-31");
});

test("the committed counts start on the day the script counts from, which the labels call June 2026", () => {
  const data = JSON.parse(readFileSync("content/commits.json", "utf8"));
  expect(data.since).toBe(SINCE);
  expect(SINCE).toBe("2026-06-01");
  expect(Number.isInteger(data.github) && Number.isInteger(data.gitlab)).toBe(true);
  expect(data.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
