import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_COMMENTS } from "@/mock/data";
import { MyPageCommentList } from "./_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageCommentsPage");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-comments" },
  };
}

export default async function Page() {
  const t = await getTranslations("MyPageCommentsPage");

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <MyPageCommentList comments={MOCK_MYPAGE_COMMENTS} />
    </>
  );
}
