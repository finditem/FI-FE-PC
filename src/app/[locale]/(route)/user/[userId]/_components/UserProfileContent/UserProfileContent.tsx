"use client";

import { ReactNode, useId } from "react";
import { useTranslations } from "next-intl";
import { PostListCard, ReviewCard, UnderlineTabs } from "@/components";
import { useTabQuery } from "@/hooks";
import { cn } from "@/utils";
import { USER_PROFILE_TABS } from "../../_constants/USER_PROFILE_TABS";
import type { UserProfile, UserProfileTab } from "../../_types/UserProfile";
import UserCommentCard from "./_internal/UserCommentCard/UserCommentCard";
import UserProfileState from "./_internal/UserProfileState/UserProfileState";

// 영어 문구("Comments")는 390px을 넷으로 나눈 칸보다 넓어 옆 탭과 붙으므로, 칸이 글자와 양옆 8px보다 좁아지지 않게 한다. 한국어는 Figma 너비 그대로다.
const TAB_MIN_WIDTH = "[&>[role=tab]]:min-w-max [&>[role=tab]]:px-2";

/**
 * 사용자 프로필의 탭(게시글, 댓글, 즐겨찾기, 받은 후기)과 고른 탭의 카드 목록입니다.
 *
 * @remarks
 * - 고른 탭은 FI-FE처럼 `?tab=` 쿼리에 담습니다.
 * - Figma처럼 탭은 왼쪽 390px 안에만 두고, 회색 밑줄은 콘텐츠 너비 전체에 그립니다.
 * - 목록이 비었거나 불러오는 중이면 `UserProfileState`를 그립니다.
 *
 * @author jikwon
 */

interface UserProfileContentProps {
  /** 보여 줄 사용자와 탭별 목록 */
  profile: UserProfile;
  /** 목록을 불러오는 중인지 여부 (default: false) */
  isLoading?: boolean;
}

/**
 * @example
 * ```tsx
 * <UserProfileContent profile={profile} isLoading={isLoading} />
 * ```
 */
const UserProfileContent = ({ profile, isLoading = false }: UserProfileContentProps) => {
  const t = useTranslations("UserProfilePage");
  const { tab, setTab } = useTabQuery(USER_PROFILE_TABS);
  const panelId = useId();

  const itemsByTab: Record<UserProfileTab, ReactNode[]> = {
    posts: profile.posts.map((post) => (
      <PostListCard key={post.postId} post={post} variant="outlined" />
    )),
    comments: profile.comments.map((comment) => (
      <UserCommentCard key={comment.commentId} comment={comment} />
    )),
    favorites: profile.favorites.map((post) => (
      <PostListCard key={post.postId} post={post} variant="outlined" />
    )),
    reviews: profile.reviews.map((review) => (
      <ReviewCard key={review.reviewId} review={review} className="px-8 py-[30px]" />
    )),
  };
  const items = itemsByTab[tab];

  const renderItems = () => {
    if (isLoading) return <UserProfileState variant="loading" />;
    if (items.length === 0) return <UserProfileState variant={tab} />;

    return <ul className="flex flex-col gap-5">{items}</ul>;
  };

  return (
    <>
      {/* 탭의 초록 막대가 전체 너비 밑줄을 덮도록 탭을 밑줄 위로 1px 겹친다. */}
      <div className="border-b border-divider-default">
        <UnderlineTabs
          tabs={USER_PROFILE_TABS.map((value) => ({ value, label: t(`tabs.${value}`) }))}
          value={tab}
          onChange={setTab}
          panelId={panelId}
          ariaLabel={t("tabListLabel")}
          widthClassName="w-max min-w-[390px]"
          className={cn("-mb-px px-5", TAB_MIN_WIDTH)}
        />
      </div>
      <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${tab}`} aria-busy={isLoading}>
        {renderItems()}
      </div>
    </>
  );
};

export default UserProfileContent;
