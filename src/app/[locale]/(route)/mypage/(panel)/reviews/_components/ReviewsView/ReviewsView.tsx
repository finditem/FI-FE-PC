"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { EmptyState, ReviewCard, UnderlineTabs } from "@/components";
import type { ReviewCardReview } from "@/components";
import { useToast } from "@/context/ToastContext";
import { useTabQuery } from "@/hooks";
import ReviewListSkeleton from "./_internal/ReviewListSkeleton/ReviewListSkeleton";

const REVIEW_TABS = ["received", "sent", "hidden"] as const;

const EMPTY_ICON = {
  received: "EmptyReceivedReview",
  sent: "EmptySentReview",
  hidden: "EmptyHiddenReview",
} as const;

/**
 * 찾길 후기 화면의 탭과 후기 목록입니다. Figma `FNC-041_후기`(22564:196435)를 따릅니다.
 *
 * @remarks
 * - 고른 탭은 FI-FE처럼 `?tab=` 쿼리에 담습니다.
 * - 받은 후기를 숨기면 목록에서 빼고 토스트를 띄웁니다. 새로고침하면 다시 보입니다.
 * - 보낸 후기와 숨긴 후기는 목록 시안과 데이터가 없어 빈 화면만 그립니다.
 *
 * @author jikwon
 */

interface ReviewsViewProps {
  /** 내가 받은 후기 목록 */
  receivedReviews: ReviewCardReview[];
  /** 후기를 불러오는 중인지 여부. `true`이면 목록 자리에 스켈레톤을 그립니다. (default: false) */
  isLoading?: boolean;
}

/**
 * @example
 * ```tsx
 * <ReviewsView receivedReviews={reviews} isLoading={isLoading} />
 * ```
 */
const ReviewsView = ({ receivedReviews, isLoading = false }: ReviewsViewProps) => {
  const t = useTranslations("MyPageReviewsPage");
  const { addToast } = useToast();
  const { tab, setTab } = useTabQuery(REVIEW_TABS);
  const panelId = useId();
  const [hiddenReviewIds, setHiddenReviewIds] = useState<number[]>([]);

  // TODO(지권): 보낸 후기와 숨긴 후기의 목록 시안이 나오고 API를 옮길 때 두 탭의 목록을 그린다.
  const reviews =
    tab === "received"
      ? receivedReviews.filter(({ reviewId }) => !hiddenReviewIds.includes(reviewId))
      : [];

  // TODO(지권): 후기 숨기기 API(`useHideReview`)를 옮길 때 요청이 성공한 뒤 목록에서 빼고, 실패하면 실패 토스트를 띄운다.
  const hideReview = (reviewId: number) => {
    setHiddenReviewIds((ids) => [...ids, reviewId]);
    addToast(t("hideSuccess"), "success");
  };

  const renderReviews = () => {
    if (isLoading) return <ReviewListSkeleton />;

    if (reviews.length === 0) {
      return (
        <EmptyState
          icon={EMPTY_ICON[tab]}
          title={t(`empty.${tab}.title`)}
          description={t(`empty.${tab}.description`)}
        />
      );
    }

    return (
      <>
        <h2 className="flex gap-1 px-5 pb-3 pt-6 text-body1-semibold text-layout-header-default">
          {t("countLabel")}
          <span>{reviews.length}</span>
        </h2>
        <ul className="flex flex-col gap-5">
          {reviews.map((review) => (
            <ReviewCard
              key={review.reviewId}
              review={review}
              onHide={() => hideReview(review.reviewId)}
              className="px-[19.5px] py-[29.5px] shadow-[0_0_12px_rgba(0,0,0,0.04)]"
            />
          ))}
        </ul>
      </>
    );
  };

  return (
    <>
      <UnderlineTabs
        tabs={REVIEW_TABS.map((value) => ({ value, label: t(`tabs.${value}`) }))}
        value={tab}
        onChange={setTab}
        panelId={panelId}
        ariaLabel={t("tabListLabel")}
        className="mt-8 px-5"
      />
      <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${tab}`} aria-busy={isLoading}>
        {renderReviews()}
      </div>
    </>
  );
};

export default ReviewsView;
