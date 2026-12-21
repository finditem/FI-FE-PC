import type { HomeItemCategory } from "../_types/HomeItem";
import type { HomePlaceStatus, HomePlaceType } from "../_types/HomePlace";

/** 분실했어요, 발견했어요 카드. 문구는 `LostFindActions` 번역 네임스페이스의 `{type}Title`, `{type}Subtitle` 키다. */
export const LOST_FIND_ACTIONS = [
  {
    type: "lost",
    href: "/write/post?type=lost",
    image: { src: "/main/home-lost-action.webp", width: 71, height: 65 },
    // Figma `gradient/bg/cta/lost`, `gradient/bg/cta/found`는 대응하는 토큰이 없어 값을 그대로 쓴다.
    cardClassName: "bg-[linear-gradient(128.76deg,#fdf1ed_31.83%,#fdefeb_40.51%,#ffd6c8_182.19%)]",
    subtitleClassName: "text-[#907b74]",
  },
  {
    type: "found",
    href: "/write/post?type=find",
    image: { src: "/main/home-found-action.webp", width: 68, height: 50 },
    cardClassName: "bg-[linear-gradient(128.29deg,#ebfbf1_32.03%,#c4f5d6_101.49%)]",
    subtitleClassName: "text-[#54695c]",
  },
] as const;

/** 썸네일이 없는 게시글 카드에 보여 줄 카테고리 아이콘 */
export const CATEGORY_ICON = {
  ELECTRONICS: "CategoryElectronics",
  WALLET: "CategoryWallet",
  ID_CARD: "CategoryIdCard",
  JEWELRY: "CategoryJewelry",
  BAG: "CategoryBag",
  CARD: "CategoryCard",
  ETC: "CategoryEtc",
} as const satisfies Record<HomeItemCategory, string>;

/**
 * 동네 분실물 보관함 더보기와 지도 위 칩으로 여는 게시글 목록 패널의 열림 표시 파라미터. FI-FE `FEED_PARAM`과 같다.
 * `?feed=post`면 왼쪽 패널이 게시글 목록으로 바뀌고, 목록에서 카테고리 없이 "모두보기"를 다시 누르면 지워져 기본 패널로 돌아간다.
 */
export const FEED_PARAM = "feed";
export const FEED_PARAM_VALUE = "post";

/**
 * 헤더 위치 검색으로 고른 주소 파라미터. 헤더 `HeaderSearch`가 `/?search=주소`로 이동할 때 쓰는 값과 같다.
 * 있으면 왼쪽 패널이 검색한 위치의 게시글 목록으로 바뀐다.
 */
export const SEARCH_PARAM = "search";

/** 게시글 목록의 카테고리 필터 파라미터. FI-FE와 같이 값은 소문자(`?category=wallet`)로 둔다. */
export const CATEGORY_PARAM = "category";

/** 카테고리 드롭다운에 보여 줄 순서 */
export const HOME_ITEM_CATEGORIES = [
  "ELECTRONICS",
  "WALLET",
  "ID_CARD",
  "JEWELRY",
  "BAG",
  "CARD",
  "ETC",
] as const satisfies readonly HomeItemCategory[];

/**
 * 게시글 목록 패널의 모두보기·카테고리 칩 모양과 색. 좌우 여백은 칩마다 달라 각 칩에서 정한다.
 * - `selected`: 고른 칩. 어두운 배경
 * - `outlined`: 아무 카테고리도 고르지 않았을 때 고르지 않은 칩. 흰 배경과 회색 테두리
 * - `filled`: 카테고리를 고른 뒤의 모두보기 칩. 회색 배경
 *
 * 테두리는 Figma 안쪽 선과 같이 칩 크기를 바꾸지 않도록 outline을 안쪽으로 그린다.
 */
export const FEED_FILTER_CHIP_STYLE = {
  base: "h-9 rounded-full text-body2-semibold flex-center",
  selected: "text-white bg-fill-neutralInversed-normal-enteredSelected",
  outlined:
    "bg-white text-neutral-strong-default outline outline-1 -outline-offset-1 outline-labelsVibrant-quaternary",
  filled: "text-neutral-strong-default bg-fill-neutral-strong-default",
} as const;

/** 동네 장소 종류 필터 칩. 라벨은 `NeighborhoodPlaceSection` 번역 네임스페이스의 `filter.{value}` 키다. */
export const PLACE_FILTER_OPTIONS = [
  "ALL",
  "POPUP",
  "CAFE",
  "RESTAURANT",
] as const satisfies readonly ("ALL" | HomePlaceType)[];

/** 장소 운영 상태 뱃지 색. FI-FE `PlaceStatusBadge`와 같은 값이다. */
export const PLACE_STATUS_STYLE = {
  OPEN: "bg-[#d0ffee] text-brand-normal-default",
  BREAK_TIME: "bg-fill-accent-lostBtn text-accent-lostItem",
  UPCOMING: "bg-layout_2depth text-labelsVibrant-secondary",
  CLOSED: "bg-layout_2depth text-labelsVibrant-secondary",
} as const satisfies Record<HomePlaceStatus, string>;

/** 경찰청 유실물 화면 경로. PC는 FI-FE와 달리 게시글 목록의 경찰청 칩(분실 탭)으로 보낸다. */
export const POLICE_LOST_ITEMS_HREF = "/list?scope=police";

/** 지도에서 누른 게시글 마커 id를 담는 쿼리 키. FI-FE와 같은 값이며, 있으면 왼쪽 패널이 마커 게시글 요약으로 바뀐다. */
export const MARKER_ID = "marker-id";

/** 장소 운영 상태 문구 키. `HomePlaceCard`, `PlaceFilterListItem` 번역 네임스페이스에 같은 키가 있다. */
export const PLACE_STATUS_LABEL_KEY = {
  OPEN: "statusOpen",
  UPCOMING: "statusUpcoming",
  BREAK_TIME: "statusBreakTime",
  CLOSED: "statusClosed",
} as const satisfies Record<HomePlaceStatus, string>;

/** 게시글 종류(`lost`, `find`) 쿼리 키. FI-FE와 같은 값이다. */
export const POST_TYPE = "post-type";

/** 지도 위 장소 칩으로 여는 장소 목록의 쿼리 키. FI-FE와 같은 값이며, 있으면 왼쪽 패널이 장소 목록으로 바뀐다. */
export const PLACE_FILTER_PARAM = "place";

/** 지도에서 고른 장소 핀의 장소 id 쿼리 키. FI-FE와 같은 값이며, 있으면 왼쪽 패널이 장소 선택 패널로 바뀐다. */
export const PLACE_ID_PARAM = "place-id";

/** 장소 선택 패널의 탭. 첫 값이 처음 열리는 탭이고, 라벨은 `PlaceDetailPanel` 번역 네임스페이스의 `{value}Tab` 키다. */
export const PLACE_DETAIL_TABS = [
  { value: "place", icon: "PlaceMarker" },
  { value: "post", icon: "PlaceNearbyPost" },
] as const;

export type PlaceDetailTab = (typeof PLACE_DETAIL_TABS)[number]["value"];

/** 장소 목록 쿼리 값과 장소 종류의 대응. 쿼리 값은 FI-FE와 같다. */
export const PLACE_FILTER_TO_TYPE = {
  popup: "POPUP",
  cafe: "CAFE",
  restaurant: "RESTAURANT",
} as const satisfies Record<string, HomePlaceType>;

export type PlaceFilterValue = keyof typeof PLACE_FILTER_TO_TYPE;

/**
 * 지도 위 칩 목록. 라벨은 `HomeMapFilterChips` 번역 네임스페이스의 `{type}` 키다.
 * `width`/`height`는 각 SVG의 실제 크기로, 분실물·발견물 아이콘만 16x18이다.
 * 분실물·발견물은 게시글 목록(`?feed=post&post-type=`)을, 팝업·카페·맛집은 장소 목록(`?place=`)을 연다.
 */
export const MAP_FILTER_CHIPS = [
  { type: "lost", icon: "/main/MainSearchChip/lost.svg", width: 16, height: 18, postType: "lost" },
  {
    type: "found",
    icon: "/main/MainSearchChip/found.svg",
    width: 16,
    height: 18,
    postType: "find",
  },
  { type: "popup", icon: "/main/MainSearchChip/popup.svg", width: 16, height: 16, place: "popup" },
  { type: "cafe", icon: "/main/MainSearchChip/cafe.svg", width: 16, height: 16, place: "cafe" },
  {
    type: "restaurant",
    icon: "/main/MainSearchChip/food.svg",
    width: 16,
    height: 16,
    place: "restaurant",
  },
] as const satisfies readonly ({
  type: string;
  icon: string;
  width: number;
  height: number;
} & ({ postType: string } | { place: PlaceFilterValue }))[];
