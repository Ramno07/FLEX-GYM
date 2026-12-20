import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { exercises } from "../exercises.js";
import { labels } from "../ui.js";

const at = path => new URL("../" + path, import.meta.url);

test("The library references real, case-sensitive assets and translated filters", () => {
  const videos = readdirSync(at("videos/"));
  const images = readdirSync(at("images/"));
  const entries = new Set();
  for (const ex of exercises) {
    const key = ex.group + "/" + ex.id;
    assert(!entries.has(key), "Duplicate entry " + key);
    entries.add(key);
    assert(videos.includes(ex.id + ".mp4"), ex.id);
    assert(images.includes(ex.sheet + ".webp"), ex.sheet);
    assert(Number.isInteger(ex.tile) && ex.tile >= 1 && ex.tile <= 9, key);
    assert(ex.seconds > 0 && ex.seconds < 60, key);
    assert(ex.en && ex.ar, key);
    for (const name of [ex.group, ex.section, ex.equipment]) {
      assert(labels[name]?.[0] && labels[name]?.[1], name);
    }
  }
});

test("Original muscle links still reach each group", () => {
  for (const group of ["chest", "arms", "legs", "shoulders", "back", "core"]) {
    assert(exercises.some(ex => ex.group === group), group);
    const page = readFileSync(at("body-parts/" + group + ".html"), "utf8");
    assert(page.includes("../#" + group), group);
  }
});
