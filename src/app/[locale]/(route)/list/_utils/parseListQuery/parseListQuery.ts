import {
  LIST_KEYWORD_PARAM,
  LIST_PAGE_PARAM,
  LIST_SCOPE_PARAM,
  LIST_SCOPES,
  LIST_TYPE_PARAM,
  LIST_TYPES,
} from "../../_constants/LIST_CONST";
import type { ListScope, ListType } from "../../_types/ListPost";

export type ListSearchParams = Record<string, string | string[] | undefined>;

export interface ListQuery {
  type: ListType;
  scope: ListScope;
  /** 1부터 시작하는 페이지 번호 */
  page: number;
  /** 앞뒤 공백을 지운 검색어. 검색하지 않았으면 빈 문자열입니다. */
  keyword: string;
}

/**
 * 게시글 목록 페이지의 `searchParams`에서 탭(`?type`), 칩(`?scope`), 페이지(`?page`), 검색어(`?keyword`)를 읽습니다.
 *
 * @remarks
 * - 알 수 없는 값이나 빠진 값은 기본값(분실 탭, 전체 칩, 1페이지, 빈 검색어)으로 바꿉니다.
 * - 같은 쿼리가 여러 번 오면 첫 값을 씁니다.
 *
 * @param searchParams - `page.tsx`가 받은 `searchParams`를 기다린 값
 * @returns 화면에 쓸 탭, 칩, 페이지, 검색어
 *
 * @author suhyeon
 *
 * @example
 * ```ts
 * parseListQuery({ scope: "police", page: "2" }); // { type: "lost", scope: "police", page: 2, keyword: "" }
 * ```
 */
const parseListQuery = (searchParams: ListSearchParams): ListQuery => {
  const first = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const typeParam = first(LIST_TYPE_PARAM);
  const scopeParam = first(LIST_SCOPE_PARAM);
  const pageParam = Number(first(LIST_PAGE_PARAM));

  return {
    type: LIST_TYPES.find((type) => type === typeParam) ?? LIST_TYPES[0],
    scope: LIST_SCOPES.find(({ value }) => value === scopeParam)?.value ?? LIST_SCOPES[0].value,
    page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
    keyword: first(LIST_KEYWORD_PARAM)?.trim() ?? "",
  };
};

export default parseListQuery;
