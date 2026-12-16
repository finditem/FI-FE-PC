import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { SIZES } from "./constantBookmark";
import Icon from "../../Icon/Icon";

/**
 * 게시글 즐겨찾기(북마크) 토글에 사용하는 공통 버튼 컴포넌트입니다. Figma 데스크탑 버전 Bookmark를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 활성이면 노란 별, 비활성이면 회색 별이며, `aria-pressed`로 토글 상태를 노출합니다.
 * - 크기는 Figma의 Large(30px), Medium(24px), Small(16px)을 `size`로 고릅니다.
 *
 * @author suhyeon
 */

interface BookmarkProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 접근성용 `aria-label` (default: 번역된 '즐겨찾기 버튼') */
  ariaLabel?: string;
  /** 북마크 활성 여부 */
  isActive: boolean;
  /** 별 아이콘 크기 (default: 'medium') */
  size?: "large" | "medium" | "small";
}

/**
 * @example
 * ```tsx
 * <Bookmark
 *   isActive={isBookmarked}
 *   size="large"
 *   onClick={() => setIsBookmarked((prev) => !prev)}
 * />
 * ```
 */

const Bookmark = ({ ariaLabel, isActive, size = "medium", ...props }: BookmarkProps) => {
  const t = useTranslations("Bookmark");

  return (
    <button
      type="button"
      {...props}
      aria-label={ariaLabel ?? t("ariaLabel")}
      aria-pressed={isActive}
    >
      <Icon
        name="Star"
        size={SIZES[size]}
        className={isActive ? "text-system-bookmark" : "text-neutralInversed-strong-pressed"}
      />
    </button>
  );
};

export default Bookmark;
