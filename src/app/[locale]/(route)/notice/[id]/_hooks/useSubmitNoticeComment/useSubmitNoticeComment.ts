import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_NOTICE_COMMENT_WRITER } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";

// TODO(지권): 댓글 등록 API를 옮길 때 FI-FE `usePostNoticeComment`로 바꾸고, 응답의 댓글로 목록을 다시 불러온다.
const requestSubmitComment = async (
  content: string,
  parentId?: number
): Promise<CommentItemType> => {
  const { userId, nickName, profileImage, shouldSubmitFail } = MOCK_NOTICE_COMMENT_WRITER;

  if (shouldSubmitFail) throw new Error("mock notice comment submit failure");

  return {
    id: Date.now(),
    deleted: false,
    depth: parentId === undefined ? 0 : 1,
    content,
    createdAt: new Date().toISOString(),
    authorResponse: { userId, nickName, profileImage },
    childCommentCount: 0,
    imageList: [],
    likeCount: 0,
    isLike: false,
    canEdit: true,
    canDelete: true,
  };
};

interface UseSubmitNoticeCommentOptions {
  /** 로그인하지 않은 사용자가 등록을 눌렀을 때 호출합니다. 로그인 안내 모달을 여는 데 씁니다. */
  onLoginRequired: () => void;
  /** 등록에 성공했을 때 등록된 댓글, 답글이면 답글을 단 댓글 ID와 함께 호출합니다. */
  onSuccess: (comment: CommentItemType, parentId?: number) => void;
}

/**
 * 공지사항에 댓글이나 답글을 등록하는 훅입니다. FI-FE `usePostNoticeCommentSubmit`, `useHandleNoticeReplySubmit`의 흐름을 따릅니다.
 *
 * @remarks
 * - 로그인하지 않았으면 요청하지 않고 `onLoginRequired`만 호출합니다.
 * - `submitComment`에 `parentId`를 넘기면 그 댓글의 답글로 등록합니다. 등록에 성공했는지를 돌려주므로 `CommentList`의 `onSubmitReply`로 그대로 넘길 수 있습니다.
 * - 실패하면 실패 토스트를 띄웁니다. 요청 중에 다시 누르지 못하게 막는 일은 입력 칸이 맡습니다.
 *
 * @returns 내용과 답글을 달 댓글 ID를 받아 등록하는 `submitComment`
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * const { submitComment } = useSubmitNoticeComment({
 *   onLoginRequired: () => setIsLoginModalOpen(true),
 *   onSuccess: addComment,
 * });
 * ```
 */
export const useSubmitNoticeComment = ({
  onLoginRequired,
  onSuccess,
}: UseSubmitNoticeCommentOptions) => {
  const t = useTranslations("NoticeCommentInput");
  const { addToast } = useToast();

  const submitComment = async (content: string, parentId?: number) => {
    if (!MOCK_NOTICE_COMMENT_WRITER.isLoggedIn) {
      onLoginRequired();
      return false;
    }

    try {
      onSuccess(await requestSubmitComment(content, parentId), parentId);
      return true;
    } catch {
      addToast(t(parentId === undefined ? "submitError" : "replySubmitError"), "error");
      return false;
    }
  };

  return { submitComment };
};
