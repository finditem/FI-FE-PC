"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { cn } from "@/utils";

interface PlaceFavoriteButtonProps {
  /** 장소 이름. 버튼의 `aria-label`에 넣습니다. */
  name: string;
  /** 처음 그릴 때의 찜 여부 */
  isFavorite: boolean;
  /** 찜 여부가 바뀐 뒤 실행할 함수 */
  onChange?: (isFavorite: boolean) => void;
}

/**
 * 장소 카드 썸네일 위의 찜 버튼입니다.
 *
 * @remarks
 * - 누르면 회색 하트가 빨간 하트로 바뀌면서 크게 튀어 올랐다 원래 크기로 돌아오고, 다시 누르면 바로 회색 하트로 돌아갑니다.
 * - 튀어 오르는 크기는 Figma heart 변형(28px에서 46px)을 따르고, 움직임을 줄이도록 설정한 환경에서는 생략합니다.
 * - 찜 API가 아직 없어 화면 안에서만 상태를 바꿉니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PlaceFavoriteButton name={name} isFavorite={isFavorite} />
 * ```
 */
const PlaceFavoriteButton = ({
  name,
  isFavorite: initialIsFavorite,
  onChange,
}: PlaceFavoriteButtonProps) => {
  const t = useTranslations("PlaceCard");
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  // 처음부터 찜한 장소는 튀어 오르지 않도록, 사용자가 눌러 찜했을 때만 애니메이션을 붙인다.
  const [isPopping, setIsPopping] = useState(false);

  const handleClick = () => {
    setIsPopping(!isFavorite);
    setIsFavorite(!isFavorite);
    onChange?.(!isFavorite);
  };

  return (
    // TODO(수현): 장소 API를 옮길 때 FI-FE의 usePlaceFavorite로 찜 추가·해제를 연결한다.
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={t("favoriteAriaLabel", { name })}
      onClick={handleClick}
      className="absolute right-3.5 top-4 h-6 w-7 flex-center"
    >
      <Icon
        name={isFavorite ? "PlaceHeartOutlineActive" : "PlaceHeartOutline"}
        width={30}
        height={26}
        className={cn(
          "max-w-none",
          isFavorite && "text-system-favorite",
          isPopping && "animate-heart-pop"
        )}
      />
    </button>
  );
};

export default PlaceFavoriteButton;
