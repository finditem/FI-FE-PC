import { useState } from "react";
import type { CommentPage } from "@/components";
import { MOCK_NOTICE_COMMENTS } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";

// Figma 시안대로 댓글을 한 번에 3개씩 보여 준다.
const COMMENT_PAGE_SIZE = 3;

// TODO(지권): 공지사항 댓글 API를 옮길 때 FI-FE `useGetNoticeComment`처럼 공지사항 ID로 무한 스크롤 요청을 보낸다.
/**
 * 공지사항 상세의 댓글을 한 페이지씩 불러오는 훅입니다.
 *
 * @remarks
 * - 처음에는 3개를 보여 주고, `loadMore`를 부를 때마다 3개씩 더 보여 줍니다. 지금은 어느 공지사항이든 같은 mock 댓글을 씁니다.
 * - `addComment`로 등록한 댓글은 바로 보이도록 목록 맨 앞에 붙입니다.
 * - `addReply`로 등록한 답글은 댓글 ID별로 `addedReplies`에 모으고, 그 댓글의 답글 수에 더합니다. `addedReplies`는 `AddedNoticeRepliesContext`로 넘깁니다.
 *
 * @returns 지금까지 불러온 댓글 페이지 `comments`, 전체 댓글 수 `totalCount`, 다음 페이지를 불러오는 `loadMore`, 등록한 댓글과 답글을 붙이는 `addComment`, `addReply`, 댓글 ID별로 등록한 답글 `addedReplies`
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * const { comments, totalCount, loadMore } = useNoticeComments();
 *
 * <CommentList comments={comments} totalCount={totalCount} onLoadMore={loadMore} useFetchReplies={useNoticeReplies} />
 * ```
 */
export const useNoticeComments = () => {
  const [visibleCount, setVisibleCount] = useState(COMMENT_PAGE_SIZE);
  const [addedComments, setAddedComments] = useState<CommentItemType[]>([]);
  const [addedReplies, setAddedReplies] = useState<Record<number, CommentItemType[]>>({});

  const loadedComments = [...addedComments, ...MOCK_NOTICE_COMMENTS.slice(0, visibleCount)];
  const remainingCount = Math.max(MOCK_NOTICE_COMMENTS.length - visibleCount, 0);

  const comments: CommentPage = {
    comments: loadedComments.map((comment) => ({
      ...comment,
      childCommentCount: comment.childCommentCount + (addedReplies[comment.id]?.length ?? 0),
    })),
    hasNext: remainingCount > 0,
    remainingCount,
  };

  const loadMore = () => setVisibleCount((count) => count + COMMENT_PAGE_SIZE);

  const addComment = (comment: CommentItemType) => setAddedComments((prev) => [comment, ...prev]);

  const addReply = (parentId: number, reply: CommentItemType) =>
    setAddedReplies((prev) => ({ ...prev, [parentId]: [...(prev[parentId] ?? []), reply] }));

  return {
    comments,
    totalCount: addedComments.length + MOCK_NOTICE_COMMENTS.length,
    loadMore,
    addComment,
    addReply,
    addedReplies,
  };
};
