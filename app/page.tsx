import HomeAbout from "@/components/intro/HomeAbout";
import { SEO_DESCRIPTION, SEO_TITLE, SHARE_IMAGE } from "@/lib/seo";
import type { Metadata } from "next";
import Intro from "@/components/intro/Intro";
import { enSiteEnabled } from "@/lib/i18n/lang";
import { EN_SITE } from "@/lib/site";

// 검색 결과에 보이는 첫 화면 제목(lib/seo.ts). 영문판을 켜면 영문 첫 화면과 짝(hreflang)으로 알린다.
export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  // owner 2026-12-04(Bing 권고 대응 문구표): 첫 화면 공유 미리보기 = 검색 제목·설명과 같은 문장. openGraph를 지정하면 레이아웃 값을 통째로 덮으므로 그림도 함께.
  openGraph: { type: "website", siteName: "쏠 아스트로 하우스", locale: "ko_KR", url: "/", title: SEO_TITLE, description: SEO_DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: SEO_TITLE, description: SEO_DESCRIPTION, images: [SHARE_IMAGE.url] },
  ...(enSiteEnabled() ? { alternates: { canonical: "/", languages: { ko: "/", en: `${EN_SITE}/`, "x-default": "/" } } } : {}),
};

export default function Home() {
  return <Intro about={<HomeAbout />} />;
}
