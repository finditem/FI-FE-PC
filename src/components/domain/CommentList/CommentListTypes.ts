import type { CommentItemType } from "@/types/CommentItemType";

/** 댓글·답글 목록 한 페이지 값입니다. FI-FE `GetPostsCommentsData`에서 화면에 쓰는 값만 남겼습니다. */
export interface CommentPage {
  /** 이번까지 불러온 댓글 */
  comments: CommentItemType[];
  /** 더 불러올 댓글이 있는지 여부 */
  hasNext: boolean;
  /** 아직 불러오지 않은 댓글 수 */
  remainingCount: number;
}

/**
 * 댓글 하나의 답글을 불러오는 훅 타입입니다. FI-FE `useGetRepliesPostsComments`와 같은 모양이라 API를 옮기면 그대로 넘길 수 있습니다.
 *
 * @remarks
 * 답글 목록을 펼쳤을 때만 호출되므로 `enabled`는 항상 `true`로 넘어갑니다.
 */
export type UseFetchReplies = (params: { commentId: number; enabled: boolean }) => {
  data?: CommentPage;
  fetchNextPage: () => void;
};
