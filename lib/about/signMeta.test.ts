import { test } from "node:test";
import assert from "node:assert/strict";
import { SIGN_META } from "./signMeta.ts";
import { buildSignPages } from "./signs.ts";
import { SIGN_SLUGS } from "../seo.ts";
import data from "../../data/astro/db/astro_db_v1.4.json" with { type: "json" };

const pages = buildSignPages(data as never);
const flat = (v: string) => v.replace(/\s/g, "");

test("12별자리 검색 문구가 모두 있다", () => {
  assert.deepEqual(Object.keys(SIGN_META).sort(), [...SIGN_SLUGS].sort());
});

test("검색 설명의 날짜·원소·수호성·키워드가 해석 DB A1과 같다", () => {
  for (const p of pages) {
    const m = SIGN_META[p.slug];
    assert.ok(m, p.slug);
    for (const v of [p.dates, p.element, p.ruler, p.keywords]) assert.ok(flat(m.description).includes(flat(v)), `${p.slug}: ${v}`);
    assert.ok(m.title.startsWith(p.name), p.slug);
  }
});
