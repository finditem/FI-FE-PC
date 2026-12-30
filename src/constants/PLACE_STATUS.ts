import type { PlaceStatus } from "@/types/PlaceTypes";

/** 장소 운영 상태 뱃지 색. FI-FE `PlaceStatusBadge`와 같은 값이다. */
export const PLACE_STATUS_STYLE = {
  OPEN: "bg-[#d0ffee] text-brand-normal-default",
  BREAK_TIME: "bg-fill-accent-lostBtn text-accent-lostItem",
  UPCOMING: "bg-layout_2depth text-labelsVibrant-secondary",
  CLOSED: "bg-layout_2depth text-labelsVibrant-secondary",
} as const satisfies Record<PlaceStatus, string>;

/** 장소 운영 상태 문구 키. `PlaceCard`, `PlaceFilterListItem` 번역 네임스페이스에 같은 키가 있다. */
export const PLACE_STATUS_LABEL_KEY = {
  OPEN: "statusOpen",
  UPCOMING: "statusUpcoming",
  BREAK_TIME: "statusBreakTime",
  CLOSED: "statusClosed",
} as const satisfies Record<PlaceStatus, string>;
