import { createContext } from "react";
import type { CommentItemType } from "@/types/CommentItemType";

/**
 * 이 화면에서 바꾼 댓글·답글 좋아요 상태를 댓글 ID별로 `usePostReplies`에 전하는 context입니다.
 *
 * @remarks
 * `usePostReplies`는 공통 `CommentList`가 댓글마다 호출하는 훅이라 인자로 값을 더 받을 수 없어 context로 넘깁니다.
 * 댓글 좋아요 API를 옮기면 요청 뒤 목록을 다시 불러오므로 이 context는 지웁니다.
 *
 * @example
 * ```tsx
 * <CommentLikesContext value={likes}>
 *   <CommentList useFetchReplies={usePostReplies} {...rest} />
 * </CommentLikesContext>
 * ```
 */
export const CommentLikesContext = createContext<Record<number, boolean>>({});

/**
 * 댓글에 이 화면에서 바꾼 좋아요 상태를 덮어씁니다. 바꾸지 않은 댓글은 그대로 돌려줍니다.
 *
 * @param comment - 덮어쓸 댓글
 * @param likes - 댓글 ID별 바뀐 좋아요 상태
 *
 * @returns 좋아요 여부와 좋아요 수를 바꾼 댓글
 *
 * @example
 * ```ts
 * comments.map((comment) => applyCommentLike(comment, likes));
 * ```
 */
export const applyCommentLike = (comment: CommentItemType, likes: Record<number, boolean>) => {
  const isLike = likes[comment.id];
  if (isLike === undefined) return comment;

  return {
    ...comment,
    isLike,
    likeCount: comment.likeCount + Number(isLike) - Number(comment.isLike),
  };
};
