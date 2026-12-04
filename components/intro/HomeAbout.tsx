import Link from "next/link";
import { ABOUT_H1, ABOUT_INTRO, AT_A_GLANCE } from "@/lib/about/content";

// 첫 화면 아래 소개(owner 2026-12-04, Bing "본문이 너무 적음" 대응). 서버 컴포넌트라 처음 내려가는 HTML에 글자로 들어간다.
// 글은 /about과 같은 ABOUT_INTRO·AT_A_GLANCE 그대로(새 문구 없음), 모양도 /about의 '한눈에 보기' 카드와 같게.
export default function HomeAbout() {
  return (
    <section aria-labelledby="home-about-title" className="mb-5 rounded-2xl bg-cream px-5 py-6 text-[14px] leading-6 text-navy/85">
      <h2 id="home-about-title" className="text-[17px] font-semibold leading-snug text-navy">
        {ABOUT_H1}
      </h2>
      <p className="mt-2">{ABOUT_INTRO}</p>
      <h3 className="mt-6 text-[15px] font-semibold text-navy">한눈에 보기</h3>
      <table className="mt-2 w-full text-left text-[14px]">
        <tbody>
          {AT_A_GLANCE.map(([k, v]) => (
            <tr key={k} className="border-t border-navy/10 align-top first:border-t-0">
              <th scope="row" className="w-1/3 py-2 pr-3 font-medium text-navy">
                {k}
              </th>
              <td className="py-2">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Link href="/about" prefetch={false} className="mt-4 inline-block font-semibold text-navy underline underline-offset-2">
        더 알아보기
      </Link>
    </section>
  );
}
