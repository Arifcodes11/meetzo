import assert from "node:assert/strict";
import { test } from "node:test";

import { cn, formatDuration } from "../src/lib/utils";

test("cn merges conflicting Tailwind classes, last one wins", () => {
  assert.equal(cn("px-2", "px-4"), "px-4");
  assert.equal(cn("text-sm", false && "hidden", "font-medium"), "text-sm font-medium");
});

test("formatDuration renders a single rounded unit", () => {
  assert.equal(formatDuration(30), "30 seconds");
  assert.match(formatDuration(3600), /hour/);
});
