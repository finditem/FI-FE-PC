import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageReports");

  return { title: t("title"), other: { "page-type": "mypage-reports" } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
