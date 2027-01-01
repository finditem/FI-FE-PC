import { use, useState } from "react";
import type { UseFetchReplies } from "@/components/domain";
import { MOCK_LIST_DETAIL_REPLIES } from "@/mock/data";
import { applyCommentLike, CommentLikesContext } from "../useToggleCommentLike/CommentLikesContext";
import { AddedRepliesContext } from "./AddedRepliesContext";

// 답글 칸 안의 더 보기를 확인할 수 있게 답글은 2개씩 보여 준다.
const REPLY_PAGE_SIZE = 2;

// TODO(수현): 답글 API를 옮길 때 FI-FE `useGetRepliesPostsComments`로 바꾼다.
/**
 * 댓글 하나의 답글을 한 페이지씩 불러오는 훅입니다. `CommentList`의 `useFetchReplies`로 넘깁니다.
 *
 * @remarks
 * - 답글 n개 버튼으로 답글 칸을 펼쳤을 때 `CommentList`가 호출합니다.
 * - 처음에는 2개를 보여 주고, `fetchNextPage`를 부를 때마다 2개씩 더 보여 줍니다.
 * - 지금은 `MOCK_LIST_DETAIL_REPLIES`를 잘라서 돌려주고, 이 화면에서 새로 등록한 답글은 `AddedRepliesContext`에서 받아 불러온 답글 뒤에 붙입니다.
 * - 이 화면에서 바꾼 좋아요 상태는 `CommentLikesContext`에서 받아 답글에 덮어씁니다.
 *
 * @param params - 답글을 불러올 댓글 ID `commentId`와 요청 여부 `enabled`
 *
 * @returns 지금까지 불러온 답글 페이지 `data`, 다음 페이지를 불러오는 `fetchNextPage`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CommentList comments={comments} totalCount={totalCount} useFetchReplies={usePostReplies} />
 * ```
 */
export const usePostReplies: UseFetchReplies = ({ commentId, enabled }) => {
  const [visibleCount, setVisibleCount] = useState(REPLY_PAGE_SIZE);
  const replies = MOCK_LIST_DETAIL_REPLIES[commentId] ?? [];
  const addedReplies = use(AddedRepliesContext)[commentId] ?? [];
  const likes = use(CommentLikesContext);

  const data = enabled
    ? {
        comments: [...replies.slice(0, visibleCount), ...addedReplies].map((reply) =>
          applyCommentLike(reply, likes)
        ),
        hasNext: visibleCount < replies.length,
        remainingCount: Math.max(replies.length - visibleCount, 0),
      }
    : undefined;

  const fetchNextPage = () => setVisibleCount((count) => count + REPLY_PAGE_SIZE);

  return { data, fetchNextPage };
};
