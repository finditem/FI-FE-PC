"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

interface NoticeLikeButtonProps {
  /** 공지사항의 추천 수. `initialIsLiked`가 `true`면 내 추천이 이미 들어 있습니다. */
  likeCount: number;
  /** 처음 추천 여부 */
  initialIsLiked: boolean;
}

/**
 * 공지사항 추천 버튼입니다. 누를 때마다 추천을 켜고 끄고 추천 수를 하나씩 바꿉니다.
 *
 * @remarks
 * - 추천한 모양은 시안에 없어 FI-FE처럼 채운 아이콘과 `system-favorite` 색으로 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeLikeButton likeCount={12} initialIsLiked={false} />
 * ```
 */
const NoticeLikeButton = ({ likeCount, initialIsLiked }: NoticeLikeButtonProps) => {
  const t = useTranslations("NoticeDetailContent");
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const count = likeCount + Number(isLiked) - Number(initialIsLiked);

  // TODO(지권): 공지사항 추천 API와 로그인 상태를 옮길 때 요청을 보내고, 로그인하지 않았으면 `GuestLoginModal`을 띄운다.
  return (
    <button
      type="button"
      aria-pressed={isLiked}
      onClick={() => setIsLiked((prev) => !prev)}
      className="flex items-center gap-1"
    >
      <Icon
        name={isLiked ? "LikeActive" : "Like"}
        size={16}
        className={cn(
          "transition-colors",
          isLiked ? "text-system-favorite" : "text-labelsVibrant-quaternary"
        )}
      />
      {t("likeCount", { count })}
    </button>
  );
};

export default NoticeLikeButton;
