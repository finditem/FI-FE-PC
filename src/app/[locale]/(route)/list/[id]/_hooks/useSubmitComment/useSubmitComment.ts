import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_COMMENT_WRITER, MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";

// TODO(수현): 댓글 등록 API를 옮길 때 FI-FE `usePostPostsComments`로 바꾸고, 응답의 댓글로 목록을 다시 불러온다.
const requestSubmitComment = async (
  content: string,
  parentId?: number
): Promise<CommentItemType> => {
  if (MOCK_COMMENT_WRITER.shouldSubmitFail) {
    throw new Error("mock comment submit failure");
  }

  return {
    id: Date.now(),
    deleted: false,
    depth: parentId ? 1 : 0,
    content,
    createdAt: new Date().toISOString(),
    authorResponse: {
      userId: MOCK_COMMENT_WRITER.userId,
      nickName: MOCK_COMMENT_WRITER.nickName,
      profileImage: MOCK_COMMENT_WRITER.profileImage,
    },
    childCommentCount: 0,
    imageList: [],
    likeCount: 0,
    isLike: false,
    canEdit: true,
    canDelete: true,
  };
};

interface UseSubmitCommentOptions {
  /** 로그인하지 않은 사용자가 등록을 눌렀을 때 호출합니다. 로그인 안내 모달을 여는 데 씁니다. */
  onLoginRequired: () => void;
  /** 등록에 성공했을 때 등록된 댓글, 답글이면 답글을 단 댓글 ID와 함께 호출합니다. 목록에 붙이고 입력 칸을 비우는 데 씁니다. */
  onSuccess: (comment: CommentItemType, parentId?: number) => void;
}

/**
 * 게시글에 댓글이나 답글을 등록하는 훅입니다. FI-FE `usePostCommentSubmit`, `useHandleReplySubmit`의 흐름을 따릅니다.
 *
 * @remarks
 * - 로그인하지 않았으면 요청하지 않고 `onLoginRequired`만 호출합니다.
 * - 게시글이 그새 삭제되었거나 상태가 바뀌었으면 Figma `FNC-029_게시글_상세조회_게시글삭제 및 상태변경_PC`대로 경고 토스트를 띄우고 등록하지 않습니다.
 * - 앞뒤 공백을 지운 내용이 비어 있으면 요청하지 않습니다. `submitComment`에 `parentId`를 넘기면 그 댓글의 답글로 등록합니다.
 * - `submitComment`는 등록에 성공했는지를 돌려줍니다. 공통 `CommentList`의 `onSubmitReply`로 그대로 넘길 수 있습니다.
 * - 요청이 성공하면 `onSuccess`를, 실패하면 실패 토스트를 띄웁니다. 요청 중에는 `isPending`이 `true`이므로 입력 칸과 버튼을 막습니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER`의 `isLoggedIn`, `isPostUnavailable`, `MOCK_COMMENT_WRITER.shouldSubmitFail`로 로그인 여부, 삭제·상태 변경, 실패를 흉내 냅니다.
 *
 * @returns 요청 중 여부 `isPending`, 내용과 답글을 달 댓글 ID를 받아 등록하는 `submitComment`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { isPending, submitComment } = useSubmitComment({
 *   onLoginRequired: () => setIsLoginModalOpen(true),
 *   onSuccess: (comment) => {
 *     onSubmitted(comment);
 *     methods.reset();
 *   },
 * });
 * ```
 */
export const useSubmitComment = ({ onLoginRequired, onSuccess }: UseSubmitCommentOptions) => {
  const t = useTranslations("PostCommentInput");
  const tDetail = useTranslations("ListDetail");
  const { addToast } = useToast();
  const [isPending, setIsPending] = useState(false);

  const submitComment = async (content: string, parentId?: number) => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      onLoginRequired();
      return false;
    }

    const trimmedContent = content.trim();
    if (isPending || !trimmedContent) return false;

    // TODO(수현): 댓글 등록 API를 옮길 때 mock 대신 삭제·상태 변경된 게시글 응답으로 나눈다.
    if (MOCK_LIST_DETAIL_VIEWER.isPostUnavailable) {
      addToast(tDetail("postUnavailable"), "warning");
      return false;
    }

    setIsPending(true);

    try {
      onSuccess(await requestSubmitComment(trimmedContent, parentId), parentId);
      return true;
    } catch {
      addToast(t(parentId ? "replySubmitError" : "submitError"), "error");
      return false;
    } finally {
      setIsPending(false);
    }
  };

  return { isPending, submitComment };
};
