"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import CategoryFilter from "./_internal/CategoryFilter/CategoryFilter";
import PostFeedItem from "./_internal/PostFeedItem/PostFeedItem";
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
 *
 * @param posts - 보여 줄 게시글 목록
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostFeedPanel posts={posts} />
 * ```
 */
const PostFeedPanel = ({ posts }: { posts: readonly HomeFeedPost[] }) => {
  const t = useTranslations("PostFeedPanel");
  const { selectedCategory, setCategory, resetFilter } = useHomeFeedQuery();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const allChipStyle = selectedCategory
    ? FEED_FILTER_CHIP_STYLE.filled
    : isCategoryOpen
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
          <h2 className="text-h1-bold text-labelsVibrant-primary">{t("title")}</h2>
          <p className="text-body2-medium text-labelsVibrant-secondary">{t("subtitle")}</p>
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
        {filteredPosts.length === 0 ? (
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
