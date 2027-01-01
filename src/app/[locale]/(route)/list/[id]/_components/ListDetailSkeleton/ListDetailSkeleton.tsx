import { useTranslations } from "next-intl";
import CommentsSkeleton from "./_internal/CommentsSkeleton/CommentsSkeleton";
import PostDetailSkeleton from "./_internal/PostDetailSkeleton/PostDetailSkeleton";
import RelatedItemsSkeleton from "./_internal/RelatedItemsSkeleton/RelatedItemsSkeleton";

/**
 * 게시글 상세를 불러오는 동안 보여 주는 화면 전체 스켈레톤입니다. Figma `FNC-029_게시글_상세조회 로딩_PC`를 따릅니다.
 *
 * @remarks
 * - 게시글 정보, 댓글, 비슷한 분실물 구역을 시안대로 64px씩 띄워 쌓습니다.
 * - `loading.tsx`와 불러오기에 실패했을 때의 `error.tsx`에서 함께 씁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * export default function Loading() {
 *   return <ListDetailSkeleton />;
 * }
 * ```
 */
const ListDetailSkeleton = () => {
  const t = useTranslations("ListDetailSkeleton");

  return (
    <div
      aria-busy="true"
      aria-label={t("loadingAriaLabel")}
      className="mx-auto w-[1140px] pb-16 pt-20"
    >
      <PostDetailSkeleton />
      <div className="mt-16">
        <CommentsSkeleton />
      </div>
      <div className="mt-16">
        <RelatedItemsSkeleton />
      </div>
    </div>
  );
};

export default ListDetailSkeleton;
