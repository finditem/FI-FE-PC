"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bookmark, Icon, KebabMenuButton } from "@/components/common";
import { useToggleFavorite } from "../../../../_hooks/useToggleFavorite/useToggleFavorite";
import LoginRequiredModal from "../LoginRequiredModal/LoginRequiredModal";

const ACTION_BUTTON_STYLE = "flex size-[50px] items-center justify-center";

/**
 * 게시글 정보 오른쪽 위의 즐겨찾기·공유·더보기 버튼 묶음입니다.
 *
 * @remarks
 * - 버튼은 Figma대로 50px 칸 가운데에 24px 아이콘을 두고 2px 간격으로 놓습니다.
 * - 즐겨찾기는 `useToggleFavorite`로 켜고 끄며 결과를 토스트로 알립니다. 로그인하지 않았으면 `LoginRequiredModal`을 띄웁니다.
 * - 공유와 더보기는 아직 모양만 있습니다.
 *
 * @param isFavorite - 처음 즐겨찾기 상태
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostActions isFavorite={post.isFavorite} />
 * ```
 */
const PostActions = ({ isFavorite: initialIsFavorite }: { isFavorite: boolean }) => {
  const t = useTranslations("PostInformation");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { isFavorite, isPending, toggleFavorite } = useToggleFavorite({
    initialIsFavorite,
    onLoginRequired: () => setIsLoginModalOpen(true),
  });

  return (
    <div className="flex gap-0.5">
      <Bookmark
        isActive={isFavorite}
        ariaLabel={t("favoriteAriaLabel")}
        disabled={isPending}
        onClick={toggleFavorite}
        className={ACTION_BUTTON_STYLE}
      />
      {/* TODO(수현): 공유하기와 더보기 메뉴(수정·삭제·신고)를 옮길 때 동작을 붙인다. */}
      <button type="button" aria-label={t("shareAriaLabel")} className={ACTION_BUTTON_STYLE}>
        <Icon name="Share" size={24} />
      </button>
      <KebabMenuButton ariaLabel={t("menuAriaLabel")} className={ACTION_BUTTON_STYLE} />

      <LoginRequiredModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};

export default PostActions;
