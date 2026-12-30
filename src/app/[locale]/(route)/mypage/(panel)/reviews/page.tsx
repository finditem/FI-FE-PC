import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_RECEIVED_REVIEWS } from "@/mock/data";
import { ReviewsView } from "./_components";

interface PageProps {
  searchParams: Promise<{ mock?: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPageReviewsPage");

  return {
    title: t("title"),
    description: t("description"),
    other: { "page-type": "mypage-reviews" },
  };
}

export default async function Page({ searchParams }: PageProps) {
  const t = await getTranslations("MyPageReviewsPage");
  // TODO(지권): 후기 목록 API(`useGetMyReviews`)를 옮길 때 mock 대신 응답으로 그리고, 상태(`loading`, `empty`)를 고르는 `mock` 쿼리를 지운다.
  const { mock } = await searchParams;

  return (
    <>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <ReviewsView
        receivedReviews={mock ? [] : MOCK_MYPAGE_RECEIVED_REVIEWS}
        isLoading={mock === "loading"}
      />
    </>
  );
}
