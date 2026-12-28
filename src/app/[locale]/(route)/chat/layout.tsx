import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ChatLayout");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "chat-list" },
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="h-[calc(100vh-80px)]">{children}</div>;
}
