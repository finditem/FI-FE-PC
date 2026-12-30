import { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/utils";
import {
  SIZE_STYLES,
  GAP_STYLES,
  DEFAULT_GAP,
  PADDING_STYLES,
  SOLID_MIN_WIDTH,
  ICON_SIZE,
  VARIANT_STYLES,
  LOADING_ICON,
  BASE_STYLES,
} from "./constantButton";
import type { ButtonGap } from "./constantButton";
import Icon, { Props } from "../../Icon/Icon";

type Size = "big" | "medium" | "small";

/**
 * 다양한 스타일과 크기를 지원하는 공통 버튼 컴포넌트의 props입니다.
 *
 * @remarks
 * - `variant`, `hierarchy`, `size` 조합으로 시각적 스타일을 맞추고, 아이콘·로딩 스피너를 함께 쓸 수 있습니다.
 * - `as`로 렌더링 루트를 바꾸면(예: `Link`) 해당 컴포넌트가 받는 props는 나머지 spread로 그대로 전달됩니다.
 * - 실제 DOM이 `button`일 때만 `type: "button"`과 `disabled` 병합이 적용되며, `loading`이면 눌림을 막습니다.
 * - `ignoreBase`가 `true`이면 기본·크기·variant 클래스를 붙이지 않고 넘긴 `className`만 사용합니다.
 * - 크기는 Figma PC 버튼을 따릅니다. big 48px, medium 40px, small 36px이고, solid는 최소 너비(80/80/64px)가 있습니다.
 * - 아이콘 크기는 `size`에 맞춰 20/18/16px로 정해지며, `icon.size`로 덮어쓸 수 있습니다.
 * - 아이콘과 글자 사이 간격은 `size`에 맞춰 8/6/4px로 정해지며, `gap`으로 덮어쓸 수 있습니다. `cn`이 겹치는 Tailwind 클래스를 합치지 않으므로 간격은 `className` 대신 `gap`으로 바꿉니다.
 * - solid는 normal·subtle 모두 Figma shadow2 그림자가 붙습니다. 쓰는 곳에서 그림자를 따로 넣지 않습니다.
 * - 로딩 스피너 색은 Figma대로 solid normal은 흰색, solid subtle은 초록, outlined와 inversed는 회색입니다.
 *
 * @author hyungjun
 */

type ButtonProps<E extends ElementType = "button"> = {
  /** 렌더링에 사용할 루트 컴포넌트 (default: 'button') */
  as?: E;
  /** 버튼 스타일 변형 (default: 'solid') */
  variant?: "solid" | "outlined" | "inversed" | "auth";
  /** solid 변형의 위계 (default: 'normal') */
  hierarchy?: "normal" | "subtle";
  /** 버튼 크기 (default: 'medium') */
  size?: Size;
  /** 아이콘과 글자 사이 간격(px). 시안이 크기별 기본값과 다를 때만 넘깁니다. (default: big 8, medium 6, small 4) */
  gap?: ButtonGap;
  /** 아이콘을 자식 콘텐츠 기준 앞·뒤 배치 (`icon`이 있을 때만 적용, default: 'leading') */
  iconPosition?: "leading" | "trailing";
  /** 버튼에 표시할 아이콘에 넘길 `Icon` 설정 (`name` 등) */
  icon?: Props;
  /** 로딩 시 스피너 표시 및 상호작용 차단 (default: false) */
  loading?: boolean;
  /** outlined 버튼의 선택 상태. 초록 테두리와 글자로 바뀌고 `aria-pressed`가 붙습니다. 비활성화·로딩이면 적용되지 않습니다. (default: undefined) */
  selected?: boolean;
  /** 접근성용 `aria-label`. 없으면 속성을 생략하며 스크린 리더는 `children` 텍스트를 사용합니다. */
  ariaLabel?: string;
  /** 버튼 내부 콘텐츠 */
  children: ReactNode;
  /** `true`면 기본·크기·variant 유틸 클래스를 적용하지 않음 (default: false) */
  ignoreBase?: boolean;
} & ComponentPropsWithoutRef<E>;

/**
 * @example
 * ```tsx
 * // button으로 사용
 * <Button
 *   variant="solid"
 *   hierarchy="normal"
 *   size="medium"
 *   gap={4}
 *   icon={{ name: "Plus" }}
 *   iconPosition="leading"
 *   onClick={handleClick}
 * >
 *   추가하기
 * </Button>
 *
 * // Link 등 다른 컴포넌트로 렌더링
 * <Button as={Link} href="/about" variant="outlined" size="medium">
 *   상세보기
 * </Button>
 *
 * // ignoreBase로 기본 스타일 없이 class만 지정
 * <Button as={Link} href="/about" ignoreBase className="p-4">
 *   상세보기
 * </Button>
 * ```
 */

const Button = <E extends ElementType = "button">({
  as,
  variant = "solid",
  hierarchy = "normal",
  size = "medium",
  gap,
  iconPosition,
  icon,
  loading = false,
  selected,
  children,
  disabled,
  className = "",
  ariaLabel,
  ignoreBase,
  ...props
}: ButtonProps<E>) => {
  const Component = (as ?? "button") as ElementType;

  const isSolid = variant === "solid";
  // 비활성화·로딩이면 선택 상태보다 비활성화 스타일을 우선한다.
  const isSelected = variant === "outlined" && selected && !disabled && !loading;

  const variantClass = isSolid
    ? VARIANT_STYLES.solid[hierarchy]
    : isSelected
      ? VARIANT_STYLES.outlined.selected
      : VARIANT_STYLES[variant].base;

  const paddingClass = PADDING_STYLES[variant === "outlined" ? "bordered" : "default"][size];

  const finalIconPosition = icon && (iconPosition ?? "leading");
  const iconElement = icon && <Icon size={ICON_SIZE[size]} {...icon} />;

  const combinedStyles = ignoreBase
    ? className
    : cn(
        BASE_STYLES,
        SIZE_STYLES[size],
        GAP_STYLES[gap ?? DEFAULT_GAP[size]],
        paddingClass,
        isSolid && SOLID_MIN_WIDTH[size],
        variantClass,
        className
      );

  const isButton = Component === "button";

  const content = loading ? (
    <Icon
      name={LOADING_ICON[isSolid ? hierarchy : "neutral"]}
      className="animate-spin"
      size={ICON_SIZE[size]}
    />
  ) : (
    <>
      {finalIconPosition === "leading" && iconElement}
      {children}
      {finalIconPosition === "trailing" && iconElement}
    </>
  );

  const commonProps = {
    className: combinedStyles,
    ...(ariaLabel && { "aria-label": ariaLabel }),
    ...(loading && { "aria-busy": true }),
    ...(variant === "outlined" && selected !== undefined && { "aria-pressed": selected }),
    ...(isButton && {
      disabled: disabled || loading,
      type: "button" as const,
    }),
    ...props,
  };

  return <Component {...commonProps}>{content}</Component>;
};

export default Button;
