import { useState } from "react";
import type { CommentPage } from "@/components/domain";
import { MOCK_LIST_DETAIL_COMMENTS } from "@/mock/data";

// Figma 시안대로 댓글을 한 번에 6개씩 보여 준다.
const COMMENT_PAGE_SIZE = 6;

// TODO(수현): 댓글 목록 API를 옮길 때 FI-FE `useGetPostsComments`처럼 게시글 ID로 무한 스크롤 요청을 보낸다.
/**
 * 게시글 상세의 댓글 목록을 한 페이지씩 불러오는 훅입니다.
 *
 * @remarks
 * - 처음에는 6개를 보여 주고, `loadMore`를 부를 때마다 6개씩 더 보여 줍니다.
 * - 지금은 `MOCK_LIST_DETAIL_COMMENTS`를 잘라서 돌려주므로 요청 중 상태와 실패가 없습니다.
 *
 * @returns 지금까지 불러온 댓글 페이지 `comments`, 전체 댓글 수 `totalCount`, 다음 페이지를 불러오는 `loadMore`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { comments, totalCount, loadMore } = usePostComments();
 *
 * <CommentList comments={comments} totalCount={totalCount} onLoadMore={loadMore} useFetchReplies={usePostReplies} />
 * ```
 */
export const usePostComments = () => {
  const [visibleCount, setVisibleCount] = useState(COMMENT_PAGE_SIZE);
  const totalCount = MOCK_LIST_DETAIL_COMMENTS.length;

  const comments: CommentPage = {
    comments: MOCK_LIST_DETAIL_COMMENTS.slice(0, visibleCount),
    hasNext: visibleCount < totalCount,
    remainingCount: Math.max(totalCount - visibleCount, 0),
  };

  const loadMore = () => setVisibleCount((count) => count + COMMENT_PAGE_SIZE);

  return { comments, totalCount, loadMore };
};
