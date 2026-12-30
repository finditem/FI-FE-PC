import type { ChatFilters } from "../_types/ChatFilter";

/** 채팅 필터 모달의 정렬 선택지. 첫 값이 기본값이고, 라벨은 `ChatFilterModal`의 `sort.{value}` 키다. */
export const CHAT_FILTER_SORTS = ["LATEST", "OLDEST", "MOST_FAVORITED", "MOST_VIEWED"] as const;

/** 채팅 필터 모달의 발견/분실 선택지. 첫 값이 기본값이고, 라벨은 `ChatFilterModal`의 `type.{value}` 키다. */
export const CHAT_FILTER_TYPES = ["ALL", "FOUND", "LOST"] as const;

/** 채팅 필터를 처음 열거나 초기화했을 때의 값입니다. */
export const CHAT_FILTER_DEFAULTS: ChatFilters = {
  region: "",
  sort: CHAT_FILTER_SORTS[0],
  type: CHAT_FILTER_TYPES[0],
};

/** 채팅방에서 한 번에 고를 수 있는 사진 수. Figma `사진 4 / 5`의 분모이고, 글쓰기 사진 첨부와 같다. */
export const CHAT_IMAGE_MAX_COUNT = 5;
