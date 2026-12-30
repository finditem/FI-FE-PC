import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";

// TODO(수현): 댓글 좋아요 API를 옮길 때 FI-FE `useToggleCommentLike`처럼 `usePostLikeComment`, `useDeleteLikeComment`로 바꾼다.
const requestToggleCommentLike = async () => {
  if (MOCK_LIST_DETAIL_VIEWER.shouldCommentLikeFail) {
    throw new Error("mock comment like failure");
  }
};

/**
 * 댓글·답글 좋아요를 켜고 끄는 훅입니다. FI-FE `useToggleCommentLike`의 흐름을 따릅니다.
 *
 * @remarks
 * - 로그인하지 않았으면 요청하지 않고 `onLoginRequired`만 호출합니다.
 * - 게시글이 그새 삭제되었거나 상태가 바뀌었으면 Figma `FNC-029_게시글_상세조회_게시글삭제 및 상태변경_PC`대로 경고 토스트를 띄우고 상태를 바꾸지 않습니다.
 * - FI-FE처럼 요청 전에 좋아요 상태를 먼저 바꾸고, 요청이 실패하면 토스트 없이 이전 상태로 되돌립니다.
 * - 같은 댓글의 요청이 끝나기 전에 다시 누르면 무시해 중복 요청을 막습니다.
 * - 바뀐 상태는 댓글 ID별로 `likes`에 모으고, `applyCommentLike`로 댓글에 덮어씁니다. 답글에는 `CommentLikesContext`로 넘깁니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER`의 `isLoggedIn`, `isPostUnavailable`, `shouldCommentLikeFail`로 로그인 여부, 삭제·상태 변경, 실패를 흉내 냅니다.
 *
 * @param onLoginRequired - 로그인하지 않은 사용자가 눌렀을 때 호출합니다. 로그인 안내 모달을 여는 데 씁니다.
 *
 * @returns 댓글 ID별 바뀐 좋아요 상태 `likes`, 공통 `CommentList`의 `onFavoriteComment`로 넘기는 `toggleCommentLike`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { likes, toggleCommentLike } = useToggleCommentLike(() => setIsLoginModalOpen(true));
 *
 * <CommentList onFavoriteComment={toggleCommentLike} {...rest} />
 * ```
 */
export const useToggleCommentLike = (onLoginRequired: () => void) => {
  const tDetail = useTranslations("ListDetail");
  const { addToast } = useToast();
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  const [pendingIds, setPendingIds] = useState<number[]>([]);

  const setLike = (commentId: number, isLike: boolean) =>
    setLikes((prev) => ({ ...prev, [commentId]: isLike }));

  const toggleCommentLike = async (commentId: number, isLike: boolean) => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      onLoginRequired();
      return;
    }

    // TODO(수현): 댓글 좋아요 API를 옮길 때 mock 대신 삭제·상태 변경된 게시글 응답으로 나눈다.
    if (MOCK_LIST_DETAIL_VIEWER.isPostUnavailable) {
      addToast(tDetail("postUnavailable"), "warning");
      return;
    }

    if (pendingIds.includes(commentId)) return;

    setPendingIds((prev) => [...prev, commentId]);
    setLike(commentId, !isLike);

    try {
      await requestToggleCommentLike();
    } catch {
      setLike(commentId, isLike);
    } finally {
      setPendingIds((prev) => prev.filter((id) => id !== commentId));
    }
  };

  return { likes, toggleCommentLike };
};
