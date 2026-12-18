import type {
  LIST_FILTER_CATEGORIES,
  LIST_FILTER_FIND_STATUSES,
  LIST_FILTER_SORTS,
} from "../_constants/LIST_CONST";

/** 필터 모달에서 고른 값입니다. 적용하기를 누르기 전까지는 모달 안에서만 바뀝니다. */
export interface ListFilters {
  /** 고른 지역. 비어 있으면 지역 필터가 없습니다. */
  region: string;
  category: (typeof LIST_FILTER_CATEGORIES)[number];
  findStatus: (typeof LIST_FILTER_FIND_STATUSES)[number];
  sort: (typeof LIST_FILTER_SORTS)[number];
}
