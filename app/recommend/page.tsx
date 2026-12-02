import type { Metadata } from "next";
import RecommendPageContent from "./recommend-page-content";

export const metadata: Metadata = {
  title: "아마ON by 한끼방패 추천 제품 | 훈련과 일상의 선택",
  description: "아마ON by 한끼방패가 소개하는 훈련 후 관리 제품과 간편 간식을 한 페이지에서 살펴보세요.",
  alternates: { canonical: "https://www.amaon.kr/recommend" },
  openGraph: {
    title: "아마ON by 한끼방패 추천 제품",
    description: "훈련과 일상에 필요한 제품을 한곳에 모았습니다.",
    url: "https://www.amaon.kr/recommend",
    type: "website",
    images: [{ url: "/recommend-og.png", width: 1733, height: 907, alt: "아마ON 추천 제품: 벤플로와 바로 먹는 고구마" }],
  },
  twitter: { card: "summary_large_image", images: ["/recommend-og.png"] },
};

export default function RecommendPage() {
  return <RecommendPageContent />;
}
