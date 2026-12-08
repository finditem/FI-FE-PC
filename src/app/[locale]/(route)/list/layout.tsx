import { ReactNode, Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ListLayout");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "list" },
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* 헤더의 언어 메뉴가 useSearchParams를 써서 정적 렌더링 중 Suspense 경계가 필요하다. */}
      <Suspense fallback={<div className="h-20" />}>
        <Header />
      </Suspense>
      {children}
    </>
  );
}
