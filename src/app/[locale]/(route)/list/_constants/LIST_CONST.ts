import type { ListPostCategory } from "../_types/ListPost";

export const LIST_TYPE_PARAM = "type";
export const LIST_SCOPE_PARAM = "scope";
export const LIST_PAGE_PARAM = "page";
export const LIST_KEYWORD_PARAM = "keyword";

/** 분실/발견 탭. 첫 값이 기본 탭입니다. 라벨은 `ListBanner` 번역 네임스페이스의 `tab.{value}` 키다. */
export const LIST_TYPES = ["lost", "found"] as const;

/**
 * 게시글 목록 칩. 첫 값이 기본 칩입니다. 라벨은 `ListScopeChips` 번역 네임스페이스의 `{value}` 키다.
 * `icon`은 칩 앞 18px 아이콘이고, 경찰청 아이콘은 Figma 프레임이 18x16이라 높이를 따로 둔다.
 */
export const LIST_SCOPES = [
  { value: "all", icon: "ListGrid", iconHeight: 18 },
  { value: "neighborhood", icon: "ListMarker", iconHeight: 18 },
  { value: "police", icon: "ListPolice", iconHeight: 16 },
] as const;

export const CATEGORY_ICON = {
  ELECTRONICS: "CategoryElectronics",
  WALLET: "CategoryWallet",
  ID_CARD: "CategoryIdCard",
  JEWELRY: "CategoryJewelry",
  BAG: "CategoryBag",
  CARD: "CategoryCard",
  ETC: "CategoryEtc",
} as const satisfies Record<ListPostCategory, string>;
