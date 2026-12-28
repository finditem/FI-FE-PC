import type { CHAT_FILTER_SORTS, CHAT_FILTER_TYPES } from "../_constants/CHAT_CONST";

/** 채팅 필터 모달에서 고른 값입니다. 적용하기를 누르기 전까지는 모달 안에서만 바뀝니다. */
export interface ChatFilters {
  /** 고른 지역. 비어 있으면 지역 필터가 없습니다. */
  region: string;
  sort: (typeof CHAT_FILTER_SORTS)[number];
  type: (typeof CHAT_FILTER_TYPES)[number];
}
