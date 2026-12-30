"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EmptyState } from "@/components";
import type { Period } from "@/components";
import { MyPagePeriodFilter, MyPageSearch } from "../../../../_components";
import { isInPeriod } from "../../../../_utils/isInPeriod/isInPeriod";
import type { CommentSort, MyPageComment } from "../../_types/MyPageComment";
import CommentCard from "./_internal/CommentCard/CommentCard";
import CommentSortFilter from "./_internal/CommentSortFilter/CommentSortFilter";

/**
 * 내가 쓴 댓글 화면의 검색창, 기간과 정렬 필터, 댓글 목록입니다.
 *
 * @remarks
 * - 검색어, 기간, 정렬은 이 컴포넌트가 들고 있다가 `comments`에 바로 적용합니다. 검색은 댓글 내용만 봅니다.
 * - 조건에 맞는 댓글이 없을 때도 댓글이 없을 때의 안내를 보여 줍니다. 검색 결과가 없을 때의 화면은 시안에 없습니다.
 *
 * @param comments - 거르기 전 전체 댓글
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageCommentList comments={comments} />
 * ```
 */
const MyPageCommentList = ({ comments }: { comments: MyPageComment[] }) => {
  const t = useTranslations("MyPageCommentList");
  const [keyword, setKeyword] = useState("");
  const [period, setPeriod] = useState<Period>();
  const [sort, setSort] = useState<CommentSort>("LATEST");

  // TODO(지권): 댓글 목록 API를 옮길 때 화면에서 거르지 않고 검색어, 기간, 정렬을 요청 값으로 보낸다.
  const visibleComments = comments
    .filter(({ content, createdAt }) => content.includes(keyword) && isInPeriod(createdAt, period))
    .sort((a, b) =>
      sort === "LATEST"
        ? b.createdAt.localeCompare(a.createdAt)
        : a.createdAt.localeCompare(b.createdAt)
    );

  return (
    <>
      <div className="mt-8">
        <MyPageSearch onSearch={setKeyword} />
      </div>

      <div role="group" aria-label={t("filterLabel")} className="mb-2 mt-[18px] flex gap-3">
        <MyPagePeriodFilter period={period} onChange={setPeriod} />
        <CommentSortFilter value={sort} onChange={setSort} />
      </div>

      {visibleComments.length > 0 ? (
        <ul>
          {visibleComments.map((comment) => (
            <CommentCard key={comment.commentId} comment={comment} />
          ))}
        </ul>
      ) : (
        <EmptyState icon="NoComments" title={t("emptyTitle")} description={t("emptyDescription")} />
      )}
    </>
  );
};

export default MyPageCommentList;
