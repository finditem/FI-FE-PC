import { ButtonHTMLAttributes, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon, { Props } from "../../Icon/Icon";

/**
 * 리스트·게시판 등에서 조건 필터를 선택할 때 쓰는 공통 버튼 컴포넌트입니다. Figma 데스크탑 버전 Filter를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 선택 전에는 흰 바탕에 회색 테두리이고, 마우스를 올리거나 키보드로 포커스하면 회색 바탕, 누르는 동안 더 진한 회색, 선택되면 짙은 회색 바탕에 흰 글씨로 바뀝니다.
 * - 아이콘은 아래 화살표(`ChevronDown`)를 기준으로 하며, 선택되면 위를 향하도록 뒤집힙니다. 펼침 메뉴를 여는 필터에 쓰는 것을 전제로 합니다.
 * - `loading`이면 아이콘과 글자 대신 스피너가 보이고 버튼이 비활성화됩니다.
 * - `aria-label`에는 인자로 넘긴 문자열 뒤에 ` 필터` 접미사가 붙고, 선택 여부는 `aria-pressed`로 알립니다.
 *
 * @author suhyeon
 */

interface FilterProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼에 표시할 콘텐츠 */
  children: ReactNode;
  /** 버튼 크기. medium은 높이 40px·글자 16px, small은 높이 36px·글자 14px입니다. (default: 'medium') */
  size?: "medium" | "small";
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

const SIZE_STYLES = {
  medium: {
    base: "h-10 gap-1.5 text-body1-semibold",
    text: "px-[18px]",
    withIcon: "px-3.5",
    icon: 18,
  },
  small: { base: "h-9 gap-1 text-body2-semibold", text: "px-4", withIcon: "px-3.5", icon: 16 },
} as const;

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
        onSelected && "rotate-180",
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
        "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border outline-none transition-colors duration-150",
        sizeStyle.base,
        // 로딩 칩은 크기와 관계없이 Figma 너비(56px = 좌우 18px + 스피너 20px)로 맞춘다.
        loading ? "px-[18px]" : icon ? sizeStyle.withIcon : sizeStyle.text,
        !onSelected &&
          "border-divider-default text-neutralInversed-normal-default bg-fill-neutral-normal-default",
        !onSelected &&
          "enabled:hover:border-[transparent] enabled:hover:text-neutralInversed-normal-hover enabled:hover:bg-fill-neutralInversed-normal-hover",
        !onSelected &&
          "focus-visible:border-[transparent] focus-visible:text-neutralInversed-normal-focused focus-visible:bg-fill-neutralInversed-normal-focused",
        !onSelected &&
          "enabled:active:border-[transparent] enabled:active:text-neutralInversed-normal-pressed enabled:active:bg-fill-neutralInversed-normal-pressed",
        onSelected &&
          "border-[transparent] text-neutralInversed-normal-enteredSelected bg-fill-neutralInversed-normal-enteredSelected",
        "disabled:border-[transparent] disabled:text-neutralInversed-normal-disabled disabled:bg-fill-neutralInversed-normal-disabled",
        className
      )}
    >
      {loading ? (
        <Icon name="Loading" size={20} className="animate-spin" />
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
