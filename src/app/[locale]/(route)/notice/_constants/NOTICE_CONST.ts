export const NOTICE_KEYWORD_PARAM = "keyword";
export const NOTICE_SORT_PARAM = "sortType";

/** 공지사항 정렬. 첫 값이 기본 정렬이고, 라벨은 `NoticeSortFilter` 번역 네임스페이스의 `{value}` 키다. 값은 FI-FE 주소와 같다. */
export const NOTICE_SORTS = ["latest", "oldest", "most_viewed"] as const;
