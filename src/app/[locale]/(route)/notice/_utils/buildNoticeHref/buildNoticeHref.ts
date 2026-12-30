import {
  NOTICE_KEYWORD_PARAM,
  NOTICE_SORT_PARAM,
  NOTICE_SORTS,
} from "../../_constants/NOTICE_CONST";
import type { NoticeQuery } from "../parseNoticeQuery/parseNoticeQuery";

/**
 * 공지사항 목록으로 가는 `href` 객체를 만듭니다. 검색과 정렬이 서로의 값을 지우지 않도록 함께 씁니다.
 *
 * @remarks
 * - 기본값(빈 검색어, 최신순)은 쿼리에서 빼서 주소를 짧게 유지합니다.
 *
 * @param query - 이동할 검색어와 정렬
 * @returns `@/i18n/navigation`의 라우터와 `Link`에 넘길 `href`
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * router.push(buildNoticeHref({ ...query, keyword: "점검" }));
 * ```
 */
const buildNoticeHref = ({ keyword, sortType }: NoticeQuery) => {
  const query: Record<string, string> = {};

  if (keyword) query[NOTICE_KEYWORD_PARAM] = keyword;
  if (sortType !== NOTICE_SORTS[0]) query[NOTICE_SORT_PARAM] = sortType;

  return { pathname: "/notice", query };
};

export default buildNoticeHref;
