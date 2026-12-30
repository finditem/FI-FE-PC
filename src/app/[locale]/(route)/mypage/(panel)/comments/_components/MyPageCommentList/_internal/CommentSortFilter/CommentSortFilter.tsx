"use client";

import { useTranslations } from "next-intl";
import { FilterMenu } from "@/components";
import type { CommentSort } from "../../../../_types/MyPageComment";

const SORTS: CommentSort[] = ["LATEST", "OLDEST"];

/**
 * 댓글 정렬 칩입니다. 누르면 칩 아래에 최신순과 오래된 순을 고르는 메뉴를 엽니다.
 *
 * @remarks
 * - 최신순이 기본값이라, 오래된 순을 골랐을 때만 칩이 선택 모양이 됩니다.
 * - 메뉴는 시안처럼 칩의 가운데에 맞추고 15px 아래에 엽니다. 글자는 왼쪽에 맞춥니다.
 *
 * @param value - 적용한 정렬
 * @param onChange - 메뉴에서 고른 정렬을 받습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <CommentSortFilter value={sort} onChange={setSort} />
 * ```
 */
const CommentSortFilter = ({
  value,
  onChange,
}: {
  value: CommentSort;
  onChange: (sort: CommentSort) => void;
}) => {
  const t = useTranslations("MyPageCommentList");

  return (
    <FilterMenu
      ariaLabel={`${t("sortLabel")} ${t(`sort.${value}`)}`}
      options={SORTS.map((sort) => ({ value: sort, label: t(`sort.${sort}`) }))}
      onChange={onChange}
      isSelected={value !== "LATEST"}
      className="min-w-[84px]"
      menuClassName="left-1/2 mt-[15px] -translate-x-1/2"
      optionAlign="start"
    >
      {t(`sort.${value}`)}
    </FilterMenu>
  );
};

export default CommentSortFilter;
