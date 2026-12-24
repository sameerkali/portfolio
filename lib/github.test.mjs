import assert from "node:assert/strict";
import test from "node:test";
import { parseContributions } from "./github.ts";

const cell = (id, date, level, label) =>
  `<td tabindex="0" style="width: 10px" data-date="${date}" id="${id}" data-level="${level}" role="gridcell"></td>
   <tool-tip id="t-${id}" for="${id}" class="sr-only">${label} on some day.</tool-tip>`;

test("reads counts and levels, sorted by date", () => {
  const html =
    cell("d-0-1", "2026-01-11", 4, "1,204 contributions") +
    cell("d-0-0", "2026-01-04", 0, "No contributions") +
    cell("d-1-0", "2026-01-05", 1, "1 contribution");
  assert.deepEqual(parseContributions(html), [
    { date: "2026-01-04", level: 0, count: 0 },
    { date: "2026-01-05", level: 1, count: 1 },
    { date: "2026-01-11", level: 4, count: 1204 },
  ]);
});

test("returns nothing when the markup is not a calendar", () => {
  assert.deepEqual(parseContributions("<html>rate limited</html>"), []);
});
