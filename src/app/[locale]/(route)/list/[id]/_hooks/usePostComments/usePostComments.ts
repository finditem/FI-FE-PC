import { useState } from "react";
import type { CommentPage } from "@/components/domain";
import type { CommentItemType } from "@/types/CommentItemType";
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
 * - `addComment`로 등록한 댓글은 바로 보이도록 목록 맨 앞에 붙이고 전체 수에 더합니다.
 * - `addReply`로 등록한 답글은 댓글 ID별로 `addedReplies`에 모으고, 그 댓글의 답글 수에 더합니다. `addedReplies`는 `AddedRepliesContext`로 넘깁니다.
 * - `removeComment`로 지운 댓글과 답글은 목록과 전체 수, 답글 수에서 뺍니다. 지운 만큼 다음 댓글이 앞으로 당겨집니다.
 *
 * @returns 지금까지 불러온 댓글 페이지 `comments`, 전체 댓글 수 `totalCount`, 다음 페이지를 불러오는 `loadMore`, 등록한 댓글을 붙이는 `addComment`, 등록한 답글을 붙이는 `addReply`, 댓글 ID별로 등록한 답글 `addedReplies`, 삭제한 댓글·답글을 빼는 `removeComment`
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
  const [addedComments, setAddedComments] = useState<CommentItemType[]>([]);
  const [addedRepliesById, setAddedRepliesById] = useState<Record<number, CommentItemType[]>>({});
  const [deletedIds, setDeletedIds] = useState<number[]>([]);

  const isVisible = (comment: CommentItemType) => !deletedIds.includes(comment.id);
  const mockComments = MOCK_LIST_DETAIL_COMMENTS.filter(isVisible);
  const visibleAddedComments = addedComments.filter(isVisible);
  const addedReplies = Object.fromEntries(
    Object.entries(addedRepliesById).map(([parentId, replies]) => [
      parentId,
      replies.filter(isVisible),
    ])
  );

  const allComments = [...visibleAddedComments, ...mockComments].map((comment) => ({
    ...comment,
    childCommentCount: comment.childCommentCount + (addedReplies[comment.id]?.length ?? 0),
  }));
  const totalCount = allComments.length;

  const comments: CommentPage = {
    comments: allComments.slice(0, visibleCount + visibleAddedComments.length),
    hasNext: visibleCount < mockComments.length,
    remainingCount: Math.max(mockComments.length - visibleCount, 0),
  };

  const loadMore = () => setVisibleCount((count) => count + COMMENT_PAGE_SIZE);

  const addComment = (comment: CommentItemType) => setAddedComments((prev) => [comment, ...prev]);

  const addReply = (parentId: number, reply: CommentItemType) =>
    setAddedRepliesById((prev) => ({ ...prev, [parentId]: [...(prev[parentId] ?? []), reply] }));

  const removeComment = (commentId: number) => setDeletedIds((prev) => [...prev, commentId]);

  return { comments, totalCount, loadMore, addComment, addReply, addedReplies, removeComment };
};
