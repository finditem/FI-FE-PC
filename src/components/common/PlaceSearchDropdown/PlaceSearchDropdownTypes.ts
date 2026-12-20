/** 최근 검색어 한 개의 값입니다. */
export interface RecentSearch {
  /** 검색어 */
  keyword: string;
  /** 검색한 시각(ISO 8601). 드롭다운에는 `MM.DD`로 보여 줍니다. */
  searchedAt: string;
}

/** 주소·장소 검색 결과 한 개의 값입니다. */
export interface PlaceSearchResult {
  /** 목록 key로 쓰는 고유 값 */
  id: string;
  /** 주소 또는 장소 이름. 선택하면 이 값을 `onSelect`로 넘깁니다. */
  title: string;
  /** 장소 결과의 주소 */
  address?: string;
  /** 거리 안내 (예: `성수역 220m`) */
  distance?: string;
}

export type PlaceSearchTab = "address" | "place";

export const PLACE_SEARCH_TABS: readonly PlaceSearchTab[] = ["address", "place"];

/** "이런 곳을 많이 찾아요"에 보여 줄 추천 검색어의 번역 키. Figma 순서를 따른다. */
export const RECOMMENDED_KEYWORD_KEYS = [
  "seongsuStation",
  "ttukseomStation",
  "seoulForest",
  "yeonmujangGil",
  "seongsuiRo",
] as const;

/** 아래 키보드 안내에 보여 줄 단축키의 번역 키 */
export const KEYBOARD_GUIDE_KEYS = ["move", "select", "close"] as const;
