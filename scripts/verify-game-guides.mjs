import assert from "node:assert/strict";
import app from "../src/index.js";
import {renderGamePortal} from "../src/game-portal.js";

const portal=renderGamePortal();
for(const card of portal.matchAll(/<article\b[^>]*class="game-card"[^>]*>/g)){
  assert.ok(/data-category="[^"\s][^"]*"/.test(card[0]),"Her oyun kartına ana kategori atanmalı");
}
const paths = new Set([...portal.matchAll(/href="(\/oyunlar\/[^"#?]+?\/)"/g)].map(match=>match[1]));
assert.ok(paths.size>=6);
for (const path of paths) {
  const response = await app.fetch(new Request("https://bindoluoyun.com"+path), {});
  assert.equal(response.status,200,path);
  const html = await response.text();
  const guide = html.match(/<article id="oyun-rehberi"[^>]*>([\s\S]+?)<\/article>/)?.[1] || "";
  const sections = [...guide.matchAll(/<h3>[^<]+<\/h3><p>([^<]+)<\/p>/g)];
  assert.equal(sections.length,4,path);
  assert.ok(sections.map(match=>match[1]).join(" ").trim().split(/\s+/).length>=250,path);
}
