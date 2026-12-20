import type { HomeFeedPost } from "../../_types/HomeItem";

/**
 * 위치 검색어로 게시글을 거릅니다. 게시글 API(`/main/posts/search-location`)를 옮기기 전까지 mock 게시글로 검색 결과를 흉내 내는 데 씁니다.
 *
 * @remarks
 * - 검색어에 `노원구`처럼 `구`로 끝나는 낱말이 있으면 주소에 그 구 이름이 든 게시글을 남깁니다.
 * - 구 이름이 없으면 띄어쓰기를 뺀 검색어 전체가 주소에 든 게시글을 남깁니다.
 *
 * @param posts - 거를 게시글 목록
 * @param search - 헤더에서 고른 주소 또는 검색어
 *
 * @returns 검색한 위치의 게시글 목록. 없으면 빈 배열
 *
 * @author suhyeon
 *
 * @example
 * ```ts
 * filterPostsBySearch(MOCK_HOME_FEED_POSTS, "서울 노원구 공릉로 232"); // 노원구 게시글
 * ```
 */
const filterPostsBySearch = (posts: readonly HomeFeedPost[], search: string) => {
  // eslint-disable-next-line i18n/no-korean-literal -- 화면 문구가 아니라 한국 주소의 구 이름을 찾는 비교 값이다.
  const district = search.split(/\s+/).find((word) => word.length > 1 && word.endsWith("구"));
  const keyword = district ?? search.replace(/\s/g, "");

  return posts.filter((post) => post.address.replace(/\s/g, "").includes(keyword));
};

export default filterPostsBySearch;
