"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { FilterMenu } from "@/components";
import { useRouter } from "@/i18n/navigation";
import { NOTICE_SORTS } from "../../_constants/NOTICE_CONST";
import buildNoticeHref from "../../_utils/buildNoticeHref/buildNoticeHref";
import parseNoticeQuery from "../../_utils/parseNoticeQuery/parseNoticeQuery";

/**
 * 공지사항 정렬 칩과 펼침 메뉴입니다. 고르면 `?sortType`을 바꿉니다.
 *
 * @remarks
 * - 최신순이면 고르지 않은 회색 칩, 다른 정렬이면 짙은 칩으로 그립니다(FI-FE `NoticeFilter`와 같은 기준).
 * - 펼친 메뉴는 공지사항 시안에 없어, 다른 화면과 같은 공통 `FilterMenu`의 기본 모양으로 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeSortFilter />
 * ```
 */
const NoticeSortFilter = () => {
  const t = useTranslations("NoticeSortFilter");
  const router = useRouter();
  const query = parseNoticeQuery(useSearchParams());

  return (
    <FilterMenu
      ariaLabel={t(query.sortType)}
      options={NOTICE_SORTS.map((sortType) => ({ value: sortType, label: t(sortType) }))}
      onChange={(sortType) => router.replace(buildNoticeHref({ ...query, sortType }))}
      isSelected={query.sortType !== NOTICE_SORTS[0]}
    >
      {t(query.sortType)}
    </FilterMenu>
  );
};

export default NoticeSortFilter;
