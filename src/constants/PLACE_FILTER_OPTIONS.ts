import type { PlaceType } from "@/types/PlaceTypes";

/** 장소 종류 필터 칩의 순서. 라벨은 각 화면 번역 네임스페이스의 `filter.{value}` 키다. */
export const PLACE_FILTER_OPTIONS = [
  "ALL",
  "POPUP",
  "CAFE",
  "RESTAURANT",
] as const satisfies readonly ("ALL" | PlaceType)[];
