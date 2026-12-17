import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { SIZES } from "./constantKebabMenuButton";
import Icon from "../../Icon/Icon";

/**
 * 게시글·댓글의 케밥 메뉴를 열 때 쓰는 세로 점 세 개 트리거 버튼입니다. Figma 데스크탑 버전 Kebab Menu Button을 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled`, `aria-expanded` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 크기는 Figma의 Large(24px), Small(20px)을 `size`로 고릅니다.
 * - 점 색은 기본·호버·누름·비활성에 따라 바뀝니다. Figma의 Entered 상태는 메뉴가 열린 모습이므로, 메뉴는 사용하는 화면에서 이 버튼 옆에 띄웁니다.
 *
 * @author suhyeon
 */

interface KebabMenuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 접근성용 `aria-label` (default: 번역된 '더보기 메뉴') */
  ariaLabel?: string;
  /** 아이콘 크기 (default: 'large') */
  size?: "large" | "small";
}

/**
 * @example
 * ```tsx
 * <KebabMenuButton
 *   size="small"
 *   aria-expanded={isMenuOpen}
 *   onClick={() => setIsMenuOpen((prev) => !prev)}
 * />
 * ```
 */

const KebabMenuButton = ({
  ariaLabel,
  size = "large",
  className,
  ...props
}: KebabMenuButtonProps) => {
  const t = useTranslations("KebabMenuButton");

  return (
    <button
      type="button"
      {...props}
      aria-label={ariaLabel ?? t("ariaLabel")}
      className={cn(
        "text-neutral-normal-default hover:text-neutral-normal-hover active:text-neutral-normal-pressed disabled:text-neutral-normal-disabled",
        className
      )}
    >
      <Icon name="DetailMenu" size={SIZES[size]} />
    </button>
  );
};

export default KebabMenuButton;
