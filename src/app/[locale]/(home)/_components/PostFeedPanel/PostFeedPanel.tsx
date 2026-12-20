"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import CategoryFilter from "./_internal/CategoryFilter/CategoryFilter";
import PostFeedItem from "./_internal/PostFeedItem/PostFeedItem";
import SearchEmpty from "./_internal/SearchEmpty/SearchEmpty";
import useHomeFeedQuery from "../../_hooks/useHomeFeedQuery/useHomeFeedQuery";
import { FEED_FILTER_CHIP_STYLE } from "../../_constants/HOME_CONST";
import type { HomeFeedPost } from "../../_types/HomeItem";

/**
 * 동네 분실물 보관함의 더보기를 눌렀을 때 왼쪽 패널에 보여 주는 게시글 목록입니다. 제목과 모두보기·카테고리 칩은 위에 고정하고 목록만 스크롤합니다.
 *
 * @remarks
 * - 카테고리는 `?category` 쿼리로 거릅니다. 카테고리가 없을 때 모두보기를 다시 누르면 목록을 닫고 기본 패널로 돌아갑니다.
 * - 모두보기 칩은 Figma 시안대로 세 모양을 가집니다. 카테고리가 없으면 어두운 배경, 그 상태에서 카테고리 드롭다운을 열면 흰 배경과 테두리, 카테고리를 고르면 회색 배경입니다.
 * - 게시글 API가 아직 없어 넘겨받은 목록을 카테고리로만 걸러 보여 줍니다.
 * - `isSearchResult`이면 헤더 위치 검색 결과로 엽니다(Figma FNC-003-4). 검색한 위치에 게시글이 하나도 없으면 목록 대신 `SearchEmpty`를 보여 주고, 제목·부제와 모두보기 칩을 분실물 0개 시안대로 바꿉니다.
 *
 * @param posts - 보여 줄 게시글 목록
 * @param isSearchResult - 위치 검색 결과 목록인지 여부 (default: false)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostFeedPanel posts={posts} />
 * <PostFeedPanel posts={searchedPosts} isSearchResult />
 * ```
 */
const PostFeedPanel = ({
  posts,
  isSearchResult = false,
}: {
  posts: readonly HomeFeedPost[];
  isSearchResult?: boolean;
}) => {
  const t = useTranslations("PostFeedPanel");
  const { selectedCategory, setCategory, resetFilter } = useHomeFeedQuery();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const isSearchEmpty = isSearchResult && posts.length === 0;

  const allChipStyle = selectedCategory
    ? FEED_FILTER_CHIP_STYLE.filled
    : isCategoryOpen || isSearchEmpty
      ? FEED_FILTER_CHIP_STYLE.outlined
      : FEED_FILTER_CHIP_STYLE.selected;

  // TODO(수현): 게시글 API를 옮길 때 FI-FE PostTypeSheetContent처럼 지도 중심과 카테고리로 요청하고 무한 스크롤, 로딩·오류 상태를 붙인다.
  const filteredPosts = selectedCategory
    ? posts.filter((post) => post.category === selectedCategory)
    : posts;

  return (
    <div className="flex h-full w-[634px] shrink-0 flex-col">
      <div className="relative z-10 flex shrink-0 flex-col gap-4 px-10 pb-2 pt-10">
        <div className="flex flex-col gap-2">
          {/* TODO(수현): 확인 필요 - Figma 분실물 0개 시안만 제목·부제가 달라(주인이 찾고 있는 물건이에요) 시안대로 바꿔 둔다. 같은 문구로 맞출지 디자이너에게 확인한다. */}
          <h2 className="text-h1-bold text-labelsVibrant-primary">
            {isSearchEmpty ? t("searchEmpty.title") : t("title")}
          </h2>
          <p className="text-body2-medium text-labelsVibrant-secondary">
            {isSearchEmpty ? t("searchEmpty.subtitle") : t("subtitle")}
          </p>
        </div>

        <div role="group" aria-label={t("filterAriaLabel")} className="flex gap-2">
          <button
            type="button"
            aria-pressed={!selectedCategory}
            onClick={resetFilter}
            className={cn(FEED_FILTER_CHIP_STYLE.base, allChipStyle, "px-4")}
          >
            {t("all")}
          </button>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelect={setCategory}
            isOpen={isCategoryOpen}
            onOpenChange={setIsCategoryOpen}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-scroll pc-scrollbar pc-scrollbar-borderless">
        {isSearchEmpty ? (
          <SearchEmpty />
        ) : filteredPosts.length === 0 ? (
          <p className="w-[620px] py-10 text-center text-body2-medium text-layout-body-default">
            {t("empty")}
          </p>
        ) : (
          <ul className="w-[620px]">
            {filteredPosts.map((post) => (
              <PostFeedItem key={post.postId} post={post} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PostFeedPanel;
