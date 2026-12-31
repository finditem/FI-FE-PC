import { createContext } from "react";
import type { CommentItemType } from "@/types/CommentItemType";

/**
 * 이 화면에서 새로 등록한 답글을 댓글 ID별로 `useNoticeReplies`에 전하는 context입니다.
 *
 * @remarks
 * `useNoticeReplies`는 공통 `CommentList`가 댓글마다 호출하는 훅이라 인자로 값을 더 받을 수 없어 context로 넘깁니다.
 * 답글 API를 옮기면 등록 뒤 답글 목록을 다시 불러오므로 이 context는 지웁니다.
 *
 * @example
 * ```tsx
 * <AddedNoticeRepliesContext value={addedReplies}>
 *   <CommentList useFetchReplies={useNoticeReplies} {...rest} />
 * </AddedNoticeRepliesContext>
 * ```
 */
export const AddedNoticeRepliesContext = createContext<Record<number, CommentItemType[]>>({});
