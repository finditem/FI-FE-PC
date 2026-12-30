import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageInquiries");

  return { title: t("title"), other: { "page-type": "mypage-inquiries" } };
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
