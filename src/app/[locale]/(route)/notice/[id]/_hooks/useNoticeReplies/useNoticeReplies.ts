import { use, useState } from "react";
import type { UseFetchReplies } from "@/components";
import { MOCK_NOTICE_REPLIES } from "@/mock/data";
import { AddedNoticeRepliesContext } from "./AddedNoticeRepliesContext";

// Figma 시안에서 답글 칸에 먼저 보이는 답글이 3개다.
const REPLY_PAGE_SIZE = 3;

// TODO(지권): 답글 API를 옮길 때 FI-FE `useGetRepliesNoticeComment`로 바꾼다.
/**
 * 공지사항 댓글 하나의 답글을 한 페이지씩 불러오는 훅입니다. `CommentList`의 `useFetchReplies`로 넘깁니다.
 *
 * @remarks
 * - 처음에는 3개를 보여 주고, `fetchNextPage`를 부를 때마다 3개씩 더 보여 줍니다.
 * - 이 화면에서 새로 등록한 답글은 `AddedNoticeRepliesContext`에서 받아 불러온 답글 뒤에 붙입니다.
 *
 * @param params - 답글을 불러올 댓글 ID `commentId`와 요청 여부 `enabled`
 *
 * @returns 지금까지 불러온 답글 페이지 `data`, 다음 페이지를 불러오는 `fetchNextPage`
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <CommentList comments={comments} totalCount={totalCount} useFetchReplies={useNoticeReplies} />
 * ```
 */
export const useNoticeReplies: UseFetchReplies = ({ commentId, enabled }) => {
  const [visibleCount, setVisibleCount] = useState(REPLY_PAGE_SIZE);
  const addedReplies = use(AddedNoticeRepliesContext)[commentId] ?? [];
  const replies = MOCK_NOTICE_REPLIES[commentId] ?? [];
  const remainingCount = Math.max(replies.length - visibleCount, 0);

  const data = enabled
    ? {
        comments: [...replies.slice(0, visibleCount), ...addedReplies],
        hasNext: remainingCount > 0,
        remainingCount,
      }
    : undefined;

  const fetchNextPage = () => setVisibleCount((count) => count + REPLY_PAGE_SIZE);

  return { data, fetchNextPage };
};
