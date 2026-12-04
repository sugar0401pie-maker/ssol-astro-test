import { test } from "node:test";
import assert from "node:assert/strict";
import { DISALLOW_PATHS, PUBLIC_PATHS, SEO_DESCRIPTION, SEO_TITLE } from "./seo.ts";

test("공개 경로는 막는 경로와 겹치지 않는다", () => {
  for (const p of PUBLIC_PATHS) for (const d of DISALLOW_PATHS) assert.ok(p === "/" || !p.startsWith(d), `${p} / ${d}`);
});

test("개인 결과·결제·로그인은 검색엔진에서 막는다", () => {
  for (const d of ["/results", "/checkout", "/login", "/api/"]) assert.ok((DISALLOW_PATHS as readonly string[]).includes(d));
});

// 2026-11-04엔 40자 이내였지만, owner 2026-12-04 Bing 권고 대응 문구표의 첫 화면 제목(48자)으로 바뀌어 60자 이내로 둔다.
test("검색 제목은 60자 이내(owner 2026-12-04 문구표)", () => {
  assert.ok(SEO_TITLE.length <= 60, String(SEO_TITLE.length));
  assert.ok(SEO_DESCRIPTION.length > 0);
});
