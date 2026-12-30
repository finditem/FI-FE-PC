import {
  NOTICE_KEYWORD_PARAM,
  NOTICE_SORT_PARAM,
  NOTICE_SORTS,
} from "../../_constants/NOTICE_CONST";

export interface NoticeQuery {
  /** 앞뒤 공백을 지운 검색어. 검색하지 않았으면 빈 문자열입니다. */
  keyword: string;
  sortType: (typeof NOTICE_SORTS)[number];
}

/**
 * 공지사항 목록 주소에서 검색어(`?keyword`)와 정렬(`?sortType`)을 읽습니다.
 *
 * @remarks
 * - 빠졌거나 알 수 없는 정렬은 최신순으로 바꿉니다.
 * - 서버의 `searchParams`는 `new URLSearchParams()`로 감싸 넘기고, 클라이언트는 `useSearchParams()` 결과를 그대로 넘깁니다.
 *
 * @param params - 목록 주소의 쿼리
 * @returns 화면에 쓸 검색어와 정렬
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * parseNoticeQuery(new URLSearchParams("keyword=점검")); // { keyword: "점검", sortType: "latest" }
 * ```
 */
const parseNoticeQuery = (params: URLSearchParams): NoticeQuery => ({
  keyword: params.get(NOTICE_KEYWORD_PARAM)?.trim() ?? "",
  sortType: NOTICE_SORTS.find((sort) => sort === params.get(NOTICE_SORT_PARAM)) ?? NOTICE_SORTS[0],
});

export default parseNoticeQuery;
