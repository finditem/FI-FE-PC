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
 * - 요청이 성공하면 상태를 바꾸고 즐겨찾기·해제 성공 토스트를, 실패하면 상태를 그대로 두고 실패 토스트를 띄웁니다.
 * - 요청 중에는 `isPending`이 `true`이므로 버튼을 비활성화해 중복 요청을 막습니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER`의 `isLoggedIn`, `shouldFavoriteFail`로 로그인 여부와 실패를 흉내 냅니다.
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
  const { addToast } = useToast();
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [isPending, setIsPending] = useState(false);

  const toggleFavorite = async () => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      onLoginRequired();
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
