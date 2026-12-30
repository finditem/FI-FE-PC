import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_ACTIVITIES } from "@/mock/data";
import { MyPageActivityList } from "./_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageActivitiesPage");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-activities" },
  };
}

export default async function Page() {
  const t = await getTranslations("MyPageActivitiesPage");

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <MyPageActivityList activities={MOCK_MYPAGE_ACTIVITIES} />
    </>
  );
}
