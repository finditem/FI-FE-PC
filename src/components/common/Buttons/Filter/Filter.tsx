import { ButtonHTMLAttributes, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon, { Props } from "../../Icon/Icon";

/**
 * 리스트·게시판 등에서 조건 필터를 선택할 때 쓰는 공통 버튼 컴포넌트입니다. Figma 데스크탑 버전 Filter를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 선택 전에는 흰 바탕에 회색 테두리이고, 마우스를 올리면 회색 바탕, 누르는 동안 더 진한 회색, 선택되면 짙은 회색 바탕에 흰 글씨로 바뀝니다. 포커스 전용 모양은 없습니다.
 * - `variant="filled"`이면 선택 전에도 테두리 없이 회색 바탕입니다. 필터 패널 안의 선택지처럼 흰 바탕 위에 칩을 여러 개 늘어놓을 때 씁니다.
 * - 크기는 Figma의 Medium(높이 40px), Small(높이 36px)을 `size`로 고르며, 글자 크기·좌우 여백·아이콘 크기·간격이 함께 바뀝니다.
 * - `size="large"`는 게시글 목록 툴바의 필터 버튼처럼 높이 48px에 모서리가 10px인 사각형 모양입니다.
 * - 아이콘이 아래 화살표(`ChevronDown`)이면 선택될 때 위를 향하도록 뒤집힙니다. 다른 아이콘은 뒤집지 않습니다.
 * - `loading`이면 아이콘과 글자 대신 회색 스피너가 보이고 버튼이 비활성화됩니다. 로딩 칩은 Figma대로 `size`와 관계없이 56×36px입니다.
 * - `aria-label`에는 인자로 넘긴 문자열 뒤에 ` 필터` 접미사가 붙고, 선택 여부는 `aria-pressed`로 알립니다.
 *
 * @author suhyeon
 */

interface FilterProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼에 표시할 콘텐츠 */
  children: ReactNode;
  /** 버튼 크기. large는 높이 48px·모서리 10px·글자 16px·아이콘 18px, medium은 높이 40px·글자 16px·아이콘 18px, small은 높이 36px·글자 14px·아이콘 16px입니다. (default: 'medium') */
  size?: "large" | "medium" | "small";
  /** 선택 전 모양. outlined는 흰 바탕에 회색 테두리, filled는 테두리 없는 회색 바탕입니다. (default: 'outlined') */
  variant?: "outlined" | "filled";
  /** 로딩 시 스피너 표시 및 비활성 (default: false) */
  loading?: boolean;
  /** 표시할 아이콘에 넘길 `Icon` 설정 (`name` 등). 크기는 `size`에 맞춰 정해지며, `loading`이면 스피너가 우선합니다. */
  icon?: Props;
  /** 아이콘을 자식 콘텐츠 기준 앞·뒤 배치 (`icon`이 있을 때만, default: 'leading') */
  iconPosition?: "leading" | "trailing";
  /** 현재 필터가 선택된 상태인지 여부 */
  onSelected: boolean;
  /** 접근성용 라벨. 실제 `aria-label`은 `{값} 필터` 형식입니다. */
  ariaLabel: string;
}

// Figma 변형 수치: 텍스트만 있을 때 좌우 여백, 아이콘이 있을 때 좌우 여백과 아이콘-글자 간격, 아이콘 크기.
// Figma는 테두리를 안쪽에 그리고 CSS는 여백 바깥에 그리므로, 좌우 여백은 Figma 값에서 테두리 1px을 뺐다.
const SIZE_STYLES = {
  large: {
    base: "h-12 gap-1.5 rounded-[10px] text-body1-semibold",
    text: "px-[17px]",
    withIcon: "px-[13px]",
    icon: 18,
  },
  medium: {
    base: "h-10 gap-1.5 rounded-full text-body1-semibold",
    text: "px-[17px]",
    withIcon: "px-[13px]",
    icon: 18,
  },
  small: {
    base: "h-9 gap-1 rounded-full text-body2-semibold",
    text: "px-[15px]",
    withIcon: "px-[13px]",
    icon: 16,
  },
} as const;

// 로딩 칩은 크기와 관계없이 Figma 크기(56×36px = 좌우 18px + 스피너 20px)로 맞춘다.
const LOADING_STYLE = "h-9 rounded-full px-[17px]";

/**
 * @example
 * ```tsx
 * <Filter
 *   ariaLabel="지역"
 *   onSelected={isRegionOpen}
 *   icon={{ name: "ChevronDown" }}
 *   iconPosition="trailing"
 *   onClick={() => setIsRegionOpen((prev) => !prev)}
 * >
 *   지역
 * </Filter>
 * ```
 */
const Filter = ({
  children,
  size = "medium",
  variant = "outlined",
  loading = false,
  icon,
  iconPosition,
  onSelected,
  ariaLabel,
  className,
  disabled,
  ...props
}: FilterProps) => {
  const t = useTranslations("Filter");
  const finalIconPosition = icon && (iconPosition ?? "leading");
  const sizeStyle = SIZE_STYLES[size];

  const iconNode = icon && (
    <Icon
      size={sizeStyle.icon}
      {...icon}
      className={cn(
        "shrink-0 transition-transform duration-200 motion-reduce:transition-none",
        onSelected && icon.name === "ChevronDown" && "rotate-180",
        icon.className
      )}
    />
  );

  return (
    <button
      type="button"
      {...props}
      disabled={disabled || loading}
      aria-label={t("ariaLabel", { label: ariaLabel })}
      aria-pressed={onSelected}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center whitespace-nowrap border transition-colors duration-150",
        loading ? LOADING_STYLE : cn(sizeStyle.base, icon ? sizeStyle.withIcon : sizeStyle.text),
        !onSelected &&
          (variant === "filled"
            ? "border-[transparent] text-neutralInversed-normal-default bg-fill-neutralInversed-normal-default"
            : "border-labelsVibrant-quaternary bg-white text-neutralInversed-normal-default"),
        !onSelected &&
          "enabled:hover:border-[transparent] enabled:hover:text-neutralInversed-normal-hover enabled:hover:bg-fill-neutralInversed-normal-hover",
        !onSelected &&
          "enabled:active:border-[transparent] enabled:active:text-neutralInversed-normal-pressed enabled:active:bg-fill-neutralInversed-normal-pressed",
        onSelected &&
          "border-[transparent] text-neutralInversed-normal-enteredSelected bg-fill-neutralInversed-normal-enteredSelected",
        "disabled:border-[transparent] disabled:text-neutralInversed-normal-disabled disabled:bg-fill-neutralInversed-normal-disabled",
        className
      )}
    >
      {loading ? (
        <Icon name="LoadingGray" size={20} className="animate-spin" />
      ) : (
        <>
          {finalIconPosition === "leading" && iconNode}
          {children}
          {finalIconPosition === "trailing" && iconNode}
        </>
      )}
    </button>
  );
};

export default Filter;
