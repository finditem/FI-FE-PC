import { cn } from "@/utils";
import type { IconName } from "../../Icon/Icon";

type Size = "big" | "medium" | "small";

/** 크기별 높이와 글자. 아이콘 간격은 `gap`으로 바꿀 수 있어 `GAP_STYLES`로, 가로 여백은 테두리 유무에 따라 달라서 `PADDING_STYLES`로 나눈다. */
export const SIZE_STYLES: Record<Size, string> = {
  big: "h-12 text-body1-semibold",
  medium: "h-10 text-body2-semibold",
  small: "h-9 text-caption1-semibold",
};

/** 아이콘과 글자 사이 간격(px)으로 고를 수 있는 값 */
export type ButtonGap = 2 | 4 | 6 | 8 | 10 | 12;

/** 간격 값별 Tailwind 클래스. 클래스 이름을 동적으로 만들면 Tailwind가 찾지 못해 미리 적어 둔다. */
export const GAP_STYLES: Record<ButtonGap, string> = {
  2: "gap-0.5",
  4: "gap-1",
  6: "gap-1.5",
  8: "gap-2",
  10: "gap-2.5",
  12: "gap-3",
};

/** `gap`을 넘기지 않았을 때 쓰는 크기별 Figma 기본 간격 */
export const DEFAULT_GAP: Record<Size, ButtonGap> = {
  big: 8,
  medium: 6,
  small: 4,
};

/**
 * 크기별 가로 여백. Figma 테두리는 박스 안쪽에 그려지지만 CSS `border`는 바깥에 더해지므로,
 * 실선 테두리가 있는 outlined는 1px씩 줄인다. solid의 그라데이션 테두리는 `gradient-stroke`로 겹쳐 그려 줄이지 않는다.
 */
export const PADDING_STYLES = {
  default: { big: "px-5", medium: "px-3.5", small: "px-3" },
  bordered: { big: "px-[19px]", medium: "px-[13px]", small: "px-[11px]" },
} as const;

/** solid 버튼의 최소 너비. Figma에서 글자가 짧거나 로딩일 때도 이 너비를 유지한다. */
export const SOLID_MIN_WIDTH: Record<Size, string> = {
  big: "min-w-20",
  medium: "min-w-20",
  small: "min-w-16",
};

export const ICON_SIZE: Record<Size, number> = {
  big: 20,
  medium: 18,
  small: 16,
};

/** Figma solid 버튼의 그림자(shadow2). 그림자 토큰이 없어 임의 값으로 쓰고, normal·subtle 모두 같다. */
const SOLID_SHADOW = "shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)]";

export const VARIANT_STYLES = {
  solid: {
    normal: cn(
      SOLID_SHADOW,
      "gradient-stroke text-brand-subtle-default bg-fill-brand-strong-default hover:bg-fill-brand-strong-hover active:bg-fill-brand-strong-pressed disabled:bg-fill-brand-strong-disabled disabled:text-brand-subtle-disabled"
    ),
    // TODO(수현): 리포의 strongUseThis 토큰 값이 Figma와 반대여서(Figma default #00b76e, enteredSelected #009e53) 색 기준으로 매칭해 두었다.
    // 디자인 시스템 개편으로 토큰이 Figma와 맞춰지면 기본 글자를 strongUseThis-default, hover·pressed 글자를 Figma 토큰 이름대로 바꾼다.
    subtle: cn(
      SOLID_SHADOW,
      "gradient-stroke text-brand-strongUseThis-enteredSelected bg-fill-brand-subtle-default hover:bg-fill-brand-subtle-hover hover:text-brand-strongUseThis-default active:bg-fill-brand-subtle-pressed active:text-brand-strongUseThis-pressed disabled:bg-fill-brand-subtle-disabled disabled:text-brand-normal-disabled"
    ),
  },
  outlined: {
    base: "border text-neutral-normal-default border-neutral-normal-default bg-fill-neutral-normal-default hover:text-neutral-normal-hover hover:border-neutral-normal-hover active:bg-fill-neutral-normal-pressed active:text-neutral-normal-pressed active:border-neutral-normal-pressed disabled:bg-fill-neutral-normal-disabled disabled:text-neutral-normal-disabled disabled:border-neutral-normal-disabled",
    selected:
      "border text-brand-normal-default border-brand-normal-default bg-fill-neutral-normal-default",
  },
  inversed: {
    base: "text-neutralInversed-strong-default bg-fill-neutralInversed-strong-default hover:text-neutralInversed-strong-hover hover:bg-fill-neutralInversed-strong-hover active:text-neutralInversed-strong-pressed active:bg-fill-neutralInversed-strong-pressed disabled:text-neutralInversed-strong-disabled disabled:bg-fill-neutralInversed-strong-disabled",
  },
  auth: {
    base: "w-full h-[44px] text-body1-semibold flex-center gap-1 rounded-[10px] bg-fill-brand-strong-default text-brand-subtle-default disabled:bg-fill-brand-strong-disabled disabled:text-brand-subtle-disabled",
  },
} as const;

/** 로딩 스피너. Figma에서 브랜드 Normal은 흰색, Subtle은 초록, 회색 계열 버튼은 회색(#6B6B6B)이다. */
export const LOADING_ICON: Record<"normal" | "subtle" | "neutral", IconName> = {
  normal: "LoadingWhite",
  subtle: "Loading",
  neutral: "LoadingGray",
};

export const BASE_STYLES = "flex-center shrink-0 rounded-[10px] transition-colors duration-150";
