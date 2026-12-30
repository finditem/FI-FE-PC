import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MyPagePanelLayout } from "@/components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageChangePassword");

  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    robots: { index: false },
    other: { "page-type": "change-password" },
  };
}

/** 주소는 FI-FE와 같은 `/change-password`이지만, 시안에는 마이페이지 사이드 패널이 있어 같은 배치로 감쌉니다. */
export default function Layout({ children }: { children: ReactNode }) {
  return <MyPagePanelLayout>{children}</MyPagePanelLayout>;
}
