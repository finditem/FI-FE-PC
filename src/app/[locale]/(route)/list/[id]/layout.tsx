import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

// TODO(수현): 게시글 상세 API를 옮길 때 FI-FE처럼 게시글 제목과 요약으로 메타데이터를 만든다.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ListDetailLayout");

  return {
    title: t("title"),
    other: { "page-type": "list-detail" },
  };
}

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
