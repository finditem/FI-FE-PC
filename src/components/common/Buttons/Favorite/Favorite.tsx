import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import Icon from "../../Icon/Icon";

/**
 * 댓글 등의 좋아요 토글에 사용하는 공통 버튼 컴포넌트입니다. Figma 데스크탑 버전 Favorite를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - Figma에 하트와 엄지(thumb-up) 두 모양이 있어 `variant`로 고릅니다. 아이콘 크기는 둘 다 16px입니다.
 * - 활성이면 하트는 빨간색, 엄지는 초록색으로 바뀌고, `aria-pressed`로 토글 상태를 노출합니다.
 *
 * @author suhyeon
 */

interface FavoriteProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 접근성용 `aria-label` (default: 번역된 '좋아요 버튼') */
  ariaLabel?: string;
  /** 좋아요 활성 여부 */
  isActive: boolean;
  /** 아이콘 모양 (default: 'heart') */
  variant?: "heart" | "thumb";
}

/**
 * @example
 * ```tsx
 * <Favorite isActive={isLiked} onClick={() => setIsLiked((prev) => !prev)} />
 * <Favorite variant="thumb" isActive={isLiked} onClick={() => setIsLiked((prev) => !prev)} />
 * ```
 */

const Favorite = ({ ariaLabel, isActive, variant = "heart", ...props }: FavoriteProps) => {
  const t = useTranslations("Favorite");

  return (
    <button
      type="button"
      {...props}
      aria-label={ariaLabel ?? t("ariaLabel")}
      aria-pressed={isActive}
    >
      {variant === "heart" ? (
        <Icon
          name="Heart"
          size={16}
          className={isActive ? "text-system-favorite" : "text-neutralInversed-strong-pressed"}
        />
      ) : (
        // 활성 엄지 아이콘은 SVG에 초록 색이 들어 있어 색을 따로 지정하지 않는다.
        <Icon
          name={isActive ? "LikeActive" : "Like"}
          size={16}
          className={isActive ? undefined : "text-neutralInversed-strong-pressed"}
        />
      )}
    </button>
  );
};

export default Favorite;
