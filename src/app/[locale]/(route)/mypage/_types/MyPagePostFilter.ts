import type { MYPAGE_POST_FILTER_OPTIONS } from "../_constants/MYPAGE_POST_FILTER";

type FilterOptions = typeof MYPAGE_POST_FILTER_OPTIONS;

/** 선택지 중 하나를 고르는 필터 항목. 분류, 카테고리, 찾음 여부, 정렬입니다. */
export type MyPagePostFilterKey = keyof FilterOptions;

/** 게시글 목록에 적용한 필터 값입니다. 기간은 모달이 달라 따로 다룹니다. */
export type MyPagePostFilters = {
  /** 고른 지역. 비어 있으면 지역 필터가 없습니다. */
  region: string;
} & { [Key in MyPagePostFilterKey]: FilterOptions[Key][number] };
