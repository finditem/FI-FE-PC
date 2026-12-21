import {
  LIST_KEYWORD_PARAM,
  LIST_PAGE_PARAM,
  LIST_SCOPE_PARAM,
  LIST_SCOPES,
  LIST_TYPE_PARAM,
  LIST_TYPES,
} from "../../_constants/LIST_CONST";
import type { ListQuery } from "../parseListQuery/parseListQuery";

/**
 * 게시글 목록 페이지로 가는 `Link`의 `href` 객체를 만듭니다. 탭, 칩, 페이지 링크가 함께 씁니다.
 *
 * @remarks
 * - 기본값(분실 탭, 전체 칩, 1페이지, 빈 검색어)은 쿼리에서 빼서 주소를 짧게 유지합니다.
 * - 검색어는 그대로 넘겨 탭·칩·페이지를 옮겨도 검색 결과 안에서 이동합니다.
 * - `@/i18n/navigation`의 `Link`에 넘기면 로케일 접두사가 붙습니다.
 *
 * @param query - 이동할 탭, 칩, 페이지, 검색어
 * @returns `{ pathname: "/list", query }` 형태의 `href`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <Link href={buildListHref({ ...query, page: 2 })}>2</Link>
 * ```
 */
const buildListHref = ({ type, scope, page, keyword }: ListQuery) => {
  const query: Record<string, string> = {};

  if (type !== LIST_TYPES[0]) query[LIST_TYPE_PARAM] = type;
  if (scope !== LIST_SCOPES[0].value) query[LIST_SCOPE_PARAM] = scope;
  if (page > 1) query[LIST_PAGE_PARAM] = String(page);
  if (keyword) query[LIST_KEYWORD_PARAM] = keyword;

  return { pathname: "/list", query };
};

export default buildListHref;
