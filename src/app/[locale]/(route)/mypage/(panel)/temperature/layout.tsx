import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageTemperatureLayout");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-temperature" },
  };
}

export default async function Layout({ children }: { children: ReactNode }) {
  const t = await getTranslations("MyPageTemperatureLayout");

  // 제목은 불러오는 중에도 그대로 보이므로 화면과 스켈레톤이 함께 쓰는 레이아웃에 둔다.
  return (
    <div className="flex max-w-[640px] flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      {children}
    </div>
  );
}
