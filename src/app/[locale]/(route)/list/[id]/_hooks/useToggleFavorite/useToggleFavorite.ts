import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";

// TODO(수현): 게시글 즐겨찾기 API를 옮길 때 실제 등록·해제 요청으로 바꾼다.
const requestToggleFavorite = async () => {
  if (MOCK_LIST_DETAIL_VIEWER.shouldFavoriteFail) {
    throw new Error("mock favorite failure");
  }
};

interface UseToggleFavoriteOptions {
  /** 처음 즐겨찾기 상태 */
  initialIsFavorite: boolean;
  /** 로그인하지 않은 사용자가 눌렀을 때 호출합니다. 로그인 안내 모달을 여는 데 씁니다. */
  onLoginRequired: () => void;
}

/**
 * 게시글 즐겨찾기를 켜고 끄고, 결과를 토스트로 알리는 훅입니다. Figma `FNC-030_게시글_즐겨찾기` 시안을 따릅니다.
 *
 * @remarks
 * - 로그인하지 않았으면 요청하지 않고 `onLoginRequired`만 호출합니다.
 * - 게시글이 그새 삭제되었거나 상태가 바뀌었으면 Figma `FNC-029_게시글_상세조회_게시글삭제 및 상태변경_PC`대로 경고 토스트를 띄우고 상태를 바꾸지 않습니다.
 * - 요청이 성공하면 상태를 바꾸고 즐겨찾기·해제 성공 토스트를, 실패하면 상태를 그대로 두고 실패 토스트를 띄웁니다.
 * - 요청 중에는 `isPending`이 `true`이므로 버튼을 비활성화해 중복 요청을 막습니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER`의 `isLoggedIn`, `isPostUnavailable`, `shouldFavoriteFail`로 로그인 여부, 삭제·상태 변경, 실패를 흉내 냅니다.
 *
 * @returns 현재 즐겨찾기 상태 `isFavorite`, 요청 중 여부 `isPending`, 토글 함수 `toggleFavorite`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { isFavorite, isPending, toggleFavorite } = useToggleFavorite({
 *   initialIsFavorite: post.isFavorite,
 *   onLoginRequired: () => setIsLoginModalOpen(true),
 * });
 * ```
 */
export const useToggleFavorite = ({
  initialIsFavorite,
  onLoginRequired,
}: UseToggleFavoriteOptions) => {
  const t = useTranslations("PostInformation");
  const tDetail = useTranslations("ListDetail");
  const { addToast } = useToast();
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [isPending, setIsPending] = useState(false);

  const toggleFavorite = async () => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      onLoginRequired();
      return;
    }

    // TODO(수현): 즐겨찾기 API를 옮길 때 mock 대신 삭제·상태 변경된 게시글 응답으로 나눈다.
    if (MOCK_LIST_DETAIL_VIEWER.isPostUnavailable) {
      addToast(tDetail("postUnavailable"), "warning");
      return;
    }

    const next = !isFavorite;
    setIsPending(true);

    try {
      await requestToggleFavorite();
      setIsFavorite(next);
      addToast(t(next ? "favoriteAdded" : "favoriteRemoved"), "success");
    } catch {
      addToast(t("favoriteFailed"), "error");
    } finally {
      setIsPending(false);
    }
  };

  return { isFavorite, isPending, toggleFavorite };
};
