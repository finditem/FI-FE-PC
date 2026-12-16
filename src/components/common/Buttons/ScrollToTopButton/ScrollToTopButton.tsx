"use client";

import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

const SCROLL_TOP_HIDE_THRESHOLD_PX = 200;

/**
 * 스크롤을 일정 이상 내린 뒤에만 나타나 맨 위로 부드럽게 올려 주는 버튼입니다. Figma 데스크탑 버전 Scroll To Top Button을 따릅니다.
 *
 * @remarks
 * - `window` 스크롤을 구독해, 위에서 `SCROLL_TOP_HIDE_THRESHOLD_PX` 이내면 그리지 않습니다. `onHide`가 `true`이면 스크롤 위치와 관계없이 숨깁니다.
 * - 클릭하면 `window.scrollTo`로 맨 위까지 부드럽게 이동합니다. 화면 고정 위치는 부모에서 잡습니다.
 * - 흰 원에 회색 테두리와 위 화살표이며, 호버·누름·비활성에 따라 배경이 진해집니다(Figma에서 Brand에서 Neutral로 바뀐 색).
 * - 크기는 Figma의 Large(70px), Medium(60px), Small(48px)을 `size`로 고릅니다. Figma 메모상 Medium은 모바일용입니다.
 *
 * @author suhyeon
 */

interface ScrollToTopButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `true`이면 스크롤과 무관하게 숨김 (default: false) */
  onHide?: boolean;
  /** 버튼 크기 (default: 'large') */
  size?: "large" | "medium" | "small";
}

const SIZE_STYLES = {
  large: { button: "size-[70px]", icon: 32 },
  medium: { button: "size-[60px]", icon: 28 },
  small: { button: "size-12", icon: 24 },
} as const;

/**
 * @example
 * ```tsx
 * <ScrollToTopButton className="fixed bottom-10 right-10" />
 *
 * // 모달 등 다른 UI가 열렸을 때 강제로 숨김
 * <ScrollToTopButton onHide={isModalOpen} />
 * ```
 */

const ScrollToTopButton = ({
  onHide = false,
  size = "large",
  className,
  ...props
}: ScrollToTopButtonProps) => {
  const t = useTranslations("ScrollToTopButton");
  const [isNearTop, setIsNearTop] = useState(true);
  const styles = SIZE_STYLES[size];

  useEffect(() => {
    const handleScroll = () => setIsNearTop(window.scrollY < SCROLL_TOP_HIDE_THRESHOLD_PX);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (onHide || isNearTop) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      {...props}
      aria-label={t("ariaLabel")}
      className={cn(
        "shrink-0 rounded-full border border-labelsVibrant-quaternary transition-colors duration-150 flex-center",
        // Figma Effect 스타일 shadow2(X0 Y0 B2, X0 Y4 B8). FI-FE와 같은 값이다.
        "shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)]",
        "text-labelsVibrant-primary bg-fill-neutral-normal-default hover:bg-fill-neutral-strong-hover active:bg-fill-neutral-strong-pressed",
        "disabled:text-labelsVibrant-secondary disabled:bg-fill-neutral-strong-disabled",
        styles.button,
        className
      )}
    >
      <Icon name="ScrollTopArrow" size={styles.icon} />
    </button>
  );
};

export default ScrollToTopButton;
