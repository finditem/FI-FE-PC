import type { ListFilters } from "../_types/ListFilter";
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

/**
 * 글쓰기 메뉴 항목. 제목과 설명은 `ListWriteButton` 번역 네임스페이스의 `{type}Title`, `{type}Description` 키다.
 * 주소는 FI-FE 글쓰기 화면(`/write/post?type=lost|found`)을 따른다.
 */
export const LIST_WRITE_MENU = [
  { type: "lost", icon: "LostWriteBtn" },
  { type: "found", icon: "FindWriteBtn" },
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

/**
 * 필터 모달의 카테고리 선택지. 첫 값(`ALL`)이 기본값이고, 라벨은 `ListFilterModal` 번역 네임스페이스의 `category.{value}` 키다.
 * 순서와 항목은 Figma 필터 모달 시안을 따른다.
 */
// TODO(수현): 서버 카테고리 enum에 의류가 없어 `CLOTHING`은 임시 값이다. 필터 쿼리를 연결할 때 백엔드와 값을 맞춘다.
export const LIST_FILTER_CATEGORIES = [
  "ALL",
  "ELECTRONICS",
  "WALLET",
  "ID_CARD",
  "JEWELRY",
  "BAG",
  "CLOTHING",
  "CARD",
  "ETC",
] as const;

/** 필터 모달의 찾음 여부 선택지. 첫 값이 기본값이고, 라벨은 `ListFilterModal`의 `findStatus.{value}` 키다. */
export const LIST_FILTER_FIND_STATUSES = ["ALL", "SEARCHING", "FOUND"] as const;

/** 필터 모달의 정렬 선택지. 첫 값이 기본값이고, 라벨은 `ListFilterModal`의 `sort.{value}` 키다. */
export const LIST_FILTER_SORTS = ["LATEST", "OLDEST", "MOST_FAVORITED", "MOST_VIEWED"] as const;

/** 필터 모달을 처음 열거나 초기화했을 때의 값입니다. */
export const LIST_FILTER_DEFAULTS: ListFilters = {
  region: "",
  category: LIST_FILTER_CATEGORIES[0],
  findStatus: LIST_FILTER_FIND_STATUSES[0],
  sort: LIST_FILTER_SORTS[0],
};
