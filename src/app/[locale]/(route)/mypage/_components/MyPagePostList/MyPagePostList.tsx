"use client";

import { ReactNode, useState } from "react";
import { useTranslations } from "next-intl";
import { PostListCard } from "@/components";
import type { Period } from "@/components";
import { cn } from "@/utils";
import { MYPAGE_POST_FILTER_DEFAULTS } from "../../_constants/MYPAGE_POST_FILTER";
import type { MyPagePost } from "../../_types/MyPagePost";
import { filterMyPagePosts } from "../../_utils/filterMyPagePosts/filterMyPagePosts";
import MyPagePeriodFilter from "../MyPagePeriodFilter/MyPagePeriodFilter";
import MyPagePostFilter from "../MyPagePostFilter/MyPagePostFilter";
import MyPageSearch from "../MyPageSearch/MyPageSearch";

/**
 * 내가 쓴 게시글과 즐겨찾기 목록이 함께 쓰는 게시글 목록입니다. 제목 아래의 검색창, 필터 줄, 게시글 카드를 그립니다.
 *
 * @remarks
 * - 검색어, 기간, 필터는 이 컴포넌트가 들고 있다가 `posts`에 바로 적용합니다. 다른 화면으로 옮기면 처음 값으로 돌아갑니다.
 * - 조건에 맞는 게시글이 없을 때도 `emptyState`를 보여 줍니다. 검색 결과가 없을 때의 화면이 시안에 없어 FI-FE와 같게 했습니다.
 *
 * @author jikwon
 */

interface MyPagePostListProps {
  /** 거르기 전 전체 게시글 */
  posts: MyPagePost[];
  /** 검색창을 그릴지 여부. 시안에서 즐겨찾기 목록에만 있습니다. (default: false) */
  hasSearch?: boolean;
  /** 보여 줄 게시글이 없을 때 그릴 안내 */
  emptyState: ReactNode;
}

/**
 * @example
 * ```tsx
 * <MyPagePostList
 *   posts={posts}
 *   hasSearch
 *   emptyState={<EmptyState icon="NoPosts" title={t("emptyTitle")} description={t("emptyDescription")} />}
 * />
 * ```
 */
const MyPagePostList = ({ posts, hasSearch = false, emptyState }: MyPagePostListProps) => {
  const t = useTranslations("MyPagePostFilter");
  const [keyword, setKeyword] = useState("");
  const [period, setPeriod] = useState<Period>();
  const [filters, setFilters] = useState(MYPAGE_POST_FILTER_DEFAULTS);

  const visiblePosts = filterMyPagePosts(posts, { keyword, period, filters });

  return (
    <>
      {hasSearch && (
        <div className="mt-8">
          <MyPageSearch onSearch={setKeyword} />
        </div>
      )}

      <div
        role="group"
        aria-label={t("groupLabel")}
        className={cn("flex flex-wrap gap-3", hasSearch ? "mt-[18px]" : "mt-[26px]")}
      >
        <MyPagePeriodFilter period={period} onChange={setPeriod} />
        <MyPagePostFilter value={filters} onChange={setFilters} />
      </div>

      {visiblePosts.length > 0 ? (
        <ul className="mt-3.5 flex flex-col gap-5">
          {visiblePosts.map((post) => (
            <PostListCard key={post.postId} post={post} variant="raised" />
          ))}
        </ul>
      ) : (
        <div className="mt-2">{emptyState}</div>
      )}
    </>
  );
};

export default MyPagePostList;
