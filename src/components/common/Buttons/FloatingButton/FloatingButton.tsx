import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 화면 오른쪽 아래 등에 두고 글쓰기 메뉴 같은 주요 액션을 여는 플로팅 액션 버튼(FAB)입니다. Figma 데스크탑 버전 Floating Button을 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 초록 원 안에 흰 더하기가 있고, 기본·호버·누름·비활성에 따라 배경이 바뀝니다. 테두리는 흰 그라데이션 선(`gradient-stroke`)입니다.
 * - `isOpen`이면 Figma Pressed처럼 진한 초록 배경에 더하기가 45도 돌아 X가 되고 `aria-expanded`로 열림을 알립니다. 메뉴는 사용하는 화면에서 버튼 위에 띄웁니다.
 * - 크기는 Figma의 Medium(70px), Small(60px)을 `size`로 고릅니다. Figma 메모상 Small은 모바일용입니다.
 * - FI-FE의 공지 작성용 `mode="notice"`(연필 아이콘)는 PC 시안에 없어 가져오지 않았습니다.
 *
 * @author suhyeon
 */

interface FloatingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 접근성용 `aria-label` (default: 번역된 '플로팅 메뉴 버튼') */
  ariaLabel?: string;
  /** 버튼 크기. medium은 70px·아이콘 32px, small은 60px·아이콘 28px입니다. (default: 'medium') */
  size?: "medium" | "small";
  /** 버튼이 연 메뉴가 열려 있는지 여부. 넘기지 않으면 `aria-expanded`를 붙이지 않습니다. */
  isOpen?: boolean;
}

const SIZE_STYLES = {
  medium: { button: "size-[70px]", icon: 32 },
  small: { button: "size-[60px]", icon: 28 },
} as const;

/**
 * @example
 * ```tsx
 * <FloatingButton isOpen={isWriteMenuOpen} onClick={() => setIsWriteMenuOpen((prev) => !prev)} />
 * ```
 */

const FloatingButton = ({
  ariaLabel,
  size = "medium",
  isOpen,
  className,
  ...props
}: FloatingButtonProps) => {
  const t = useTranslations("FloatingButton");
  const styles = SIZE_STYLES[size];

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      {...props}
      aria-label={ariaLabel ?? t("ariaLabel")}
      className={cn(
        "gradient-stroke group shrink-0 rounded-full transition-colors duration-150 flex-center",
        // Figma Effect 스타일 shadow2(X0 Y0 B2, X0 Y4 B8). FI-FE 맨 위로 버튼과 같은 값이다.
        "shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)]",
        styles.button,
        isOpen
          ? "bg-fill-brand-strong-pressed"
          : "bg-fill-brand-strong-default hover:bg-fill-brand-strong-hover active:bg-fill-brand-strong-pressed",
        "disabled:bg-fill-brand-strong-disabled",
        className
      )}
    >
      <Icon
        name="FloatingPlus"
        size={styles.icon}
        className={cn(
          "text-white transition-transform duration-150 group-disabled:text-brand-normal-disabled",
          isOpen && "rotate-45"
        )}
      />
    </button>
  );
};

export default FloatingButton;
