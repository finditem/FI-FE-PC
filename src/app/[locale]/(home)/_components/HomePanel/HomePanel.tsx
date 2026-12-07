"use client";

import { ReactNode } from "react";
import PostFeedPanel from "../PostFeedPanel/PostFeedPanel";
import useHomeFeedQuery from "../../_hooks/useHomeFeedQuery/useHomeFeedQuery";
import type { HomeFeedPost } from "../../_types/HomeItem";

interface HomePanelProps {
  /** 기본 패널(분실·발견 카드, 동네 분실물 보관함, 경찰청 배너, 동네 장소). 서버 컴포넌트로 그려 넘깁니다. */
  children: ReactNode;
  /** 게시글 목록 패널에 보여 줄 게시글 */
  feedPosts: readonly HomeFeedPost[];
}

/**
 * 메인홈 왼쪽 패널입니다. `?feed=post`면 게시글 목록 패널을, 아니면 기본 패널을 보여 줍니다.
 *
 * @remarks
 * - `useSearchParams`를 쓰므로 `page.tsx`에서 Suspense 경계로 감싸고, fallback에는 기본 패널을 넘깁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HomePanel feedPosts={posts}>{defaultPanel}</HomePanel>
 * ```
 */
const HomePanel = ({ children, feedPosts }: HomePanelProps) => {
  const { isFeedOpen } = useHomeFeedQuery();

  return isFeedOpen ? <PostFeedPanel posts={feedPosts} /> : children;
};

export default HomePanel;
