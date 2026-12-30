import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MyPagePanelLayout } from "@/components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("SupportLayout");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "support" },
  };
}

/** 주소는 마이페이지 밖이지만 시안에 마이페이지 사이드 패널이 있어 공통 두 칸 배치를 씁니다. */
export default function Layout({ children }: { children: ReactNode }) {
  return <MyPagePanelLayout>{children}</MyPagePanelLayout>;
}
