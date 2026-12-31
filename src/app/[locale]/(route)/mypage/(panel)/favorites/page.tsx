import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components";
import { MOCK_MYPAGE_FAVORITE_POSTS } from "@/mock/data";
import { MyPagePostList } from "../../_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageFavoritesPage");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-favorites" },
  };
}

export default async function Page() {
  const t = await getTranslations("MyPageFavoritesPage");

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <MyPagePostList
        posts={MOCK_MYPAGE_FAVORITE_POSTS}
        hasSearch
        emptyState={
          <EmptyState
            icon="EmptyFavorite"
            title={t("emptyTitle")}
            description={t("emptyDescription")}
          />
        }
      />
    </>
  );
}
