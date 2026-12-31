import type { MyPagePostFilters } from "../_types/MyPagePostFilter";

/**
 * 게시글 필터 항목별 선택지. 첫 값이 기본값이고, 라벨은 `MyPagePostFilter` 번역 네임스페이스의 `{항목}.{값}` 키다.
 * 순서와 항목은 Figma 필터 모달 시안을 따른다.
 */
// TODO(지권): 서버 카테고리 enum에 의류가 없어 `CLOTHING`은 임시 값이다. 게시글 API를 연결할 때 백엔드와 값을 맞춘다.
export const MYPAGE_POST_FILTER_OPTIONS = {
  postType: ["ALL", "LOST", "FOUND"],
  category: [
    "ALL",
    "ELECTRONICS",
    "WALLET",
    "ID_CARD",
    "JEWELRY",
    "BAG",
    "CLOTHING",
    "CARD",
    "ETC",
  ],
  findStatus: ["ALL", "SEARCHING", "FOUND"],
  sort: ["LATEST", "OLDEST", "MOST_FAVORITED", "MOST_VIEWED"],
} as const;

/** 필터 줄에 그리는 칩 순서. 기간 칩은 모달이 달라 따로 그린다. */
export const MYPAGE_POST_FILTER_CHIPS = ["postType", "category", "sort", "findStatus"] as const;

/** 필터 모달에서 지역 아래에 그리는 섹션 순서. 칩 묶음 너비는 Figma가 따로 정한 섹션에만 둔다. */
export const MYPAGE_POST_FILTER_SECTIONS = [
  { key: "postType" },
  { key: "category", optionsClassName: "w-[350px]" },
  { key: "sort" },
  { key: "findStatus" },
] as const;

/** 필터를 고르지 않았거나 초기화했을 때의 값입니다. */
export const MYPAGE_POST_FILTER_DEFAULTS: MyPagePostFilters = {
  region: "",
  postType: "ALL",
  category: "ALL",
  findStatus: "ALL",
  sort: "LATEST",
};
