import type { Period } from "@/components";
import type { MyPagePost } from "../../_types/MyPagePost";
import type { MyPagePostFilters } from "../../_types/MyPagePostFilter";
import { isInPeriod } from "../isInPeriod/isInPeriod";

interface FilterConditions {
  /** 제목과 내용에서 찾을 검색어. 비어 있으면 검색하지 않습니다. */
  keyword: string;
  /** 등록일 기간. 없으면 모든 날짜를 보여 줍니다. */
  period?: Period;
  filters: MyPagePostFilters;
}

const COMPARE: Record<MyPagePostFilters["sort"], (a: MyPagePost, b: MyPagePost) => number> = {
  LATEST: (a, b) => b.createdAt.localeCompare(a.createdAt),
  OLDEST: (a, b) => a.createdAt.localeCompare(b.createdAt),
  MOST_FAVORITED: (a, b) => b.favoriteCount - a.favoriteCount,
  MOST_VIEWED: (a, b) => b.viewCount - a.viewCount,
};

/**
 * 게시글 목록에 검색어, 기간, 필터를 적용하고 고른 순서로 정렬합니다.
 *
 * @remarks
 * 목록 API를 연결하기 전까지 mock 목록을 화면에서 거르는 데 씁니다. 원본 배열은 바꾸지 않습니다.
 *
 * @param posts - 거를 게시글 목록
 * @param conditions - 검색어, 기간, 필터
 *
 * @returns 조건에 맞는 게시글을 정렬한 새 배열
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * const visiblePosts = filterMyPagePosts(posts, { keyword: "지갑", period, filters });
 * ```
 */
// TODO(지권): 게시글과 즐겨찾기 목록 API를 옮길 때 이 함수를 지우고 조건을 요청 값으로 보낸다.
export const filterMyPagePosts = (
  posts: MyPagePost[],
  { keyword, period, filters }: FilterConditions
) =>
  posts
    .filter(
      (post) =>
        (post.title.includes(keyword) || post.summary.includes(keyword)) &&
        post.address.includes(filters.region) &&
        (filters.postType === "ALL" || post.postType === filters.postType) &&
        (filters.category === "ALL" || post.category === filters.category) &&
        (filters.findStatus === "ALL" || post.postStatus === filters.findStatus) &&
        isInPeriod(post.createdAt, period)
    )
    .sort(COMPARE[filters.sort]);
