import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_COMMENT_WRITER } from "@/mock/data";

// TODO(수현): 댓글 삭제 API를 옮길 때 FI-FE `useDeletePostsComment`로 바꾸고, 성공하면 댓글 목록을 다시 불러온다.
const requestDeleteComment = async () => {
  if (MOCK_COMMENT_WRITER.shouldDeleteFail) {
    throw new Error("mock comment delete failure");
  }
};

/**
 * 내 댓글이나 답글을 삭제하는 훅입니다. Figma `FNC-034_댓글_메뉴_삭제완료_PC`, `FNC-034_댓글_메뉴_삭제실패_PC`를 따릅니다.
 *
 * @remarks
 * - 시안에 삭제 확인 모달이 없어 메뉴에서 고르면 바로 요청합니다.
 * - 성공하면 `onSuccess`로 목록에서 지우고 완료 토스트를, 실패하면 실패 토스트를 띄웁니다. 같은 댓글을 요청하는 중에는 다시 요청하지 않습니다.
 * - 지금은 `MOCK_COMMENT_WRITER.shouldDeleteFail`로 실패를 흉내 냅니다.
 *
 * @param onSuccess - 삭제에 성공한 댓글 ID와 함께 호출합니다.
 * @returns 댓글 ID를 받아 삭제하는 `deleteComment`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { deleteComment } = useDeleteComment(removeComment);
 *
 * <button onClick={() => deleteComment(comment.id)}>{t("deleteComment")}</button>
 * ```
 */
export const useDeleteComment = (onSuccess: (commentId: number) => void) => {
  const t = useTranslations("PostComments");
  const { addToast } = useToast();
  const [pendingIds, setPendingIds] = useState<number[]>([]);

  const deleteComment = async (commentId: number) => {
    if (pendingIds.includes(commentId)) return;

    setPendingIds((prev) => [...prev, commentId]);

    try {
      await requestDeleteComment();
      onSuccess(commentId);
      addToast(t("deleteSuccess"), "success");
    } catch {
      addToast(t("deleteError"), "error");
    } finally {
      setPendingIds((prev) => prev.filter((id) => id !== commentId));
    }
  };

  return { deleteComment };
};
