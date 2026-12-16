type Size = "medium" | "small";

/** 크기별 메뉴 모서리. Figma Medium 20px, Small 16px. */
export const MENU_RADIUS: Record<Size, string> = {
  medium: "rounded-[20px]",
  small: "rounded-2xl",
};

/** 크기별 행 높이·가로 여백·글자. Figma Medium 57px(18px), Small 52px(16px)이고 아이콘과 글자 간격은 8px로 같다. */
export const ITEM_SIZE_STYLES: Record<Size, string> = {
  medium: "h-[57px] px-7 text-h3-medium",
  small: "h-[52px] px-6 text-body1-medium",
};

export const ICON_SIZE: Record<Size, number> = {
  medium: 20,
  small: 18,
};

export const DEFAULT_TEXT_COLOR =
  "text-flatGray-900 hover:text-neutral-normal-hover active:text-neutral-normal-pressed disabled:text-neutral-normal-disabled";

/** 삭제처럼 주의가 필요한 행. Figma에서 모든 상태에 빨간 글자(#ff4242)를 유지한다. */
export const DANGER_TEXT_COLOR = "text-system-warning";
