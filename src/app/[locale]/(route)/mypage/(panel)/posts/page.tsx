import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components";
import { MOCK_MYPAGE_POSTS } from "@/mock/data";
import { MyPagePostList } from "../../_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPagePostsPage");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-posts" },
  };
}

export default async function Page() {
  const t = await getTranslations("MyPagePostsPage");

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <MyPagePostList
        posts={MOCK_MYPAGE_POSTS}
        // 리포의 `NoPosts`는 뷰박스가 작아, Figma 88px 아이콘 안의 그림 크기(53x64)와 맞추려면 84px로 그려야 한다.
        emptyState={
          <EmptyState
            icon="NoPosts"
            iconSize={84}
            title={t("emptyTitle")}
            description={t("emptyDescription")}
          />
        }
      />
    </>
  );
}
