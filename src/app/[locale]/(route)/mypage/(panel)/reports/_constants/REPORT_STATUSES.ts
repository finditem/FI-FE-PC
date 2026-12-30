/** 신고 처리 상태. 값은 신고 API의 `status`이고, 문구는 `MyPageReports.status`의 같은 키다. 순서는 Figma 상태 필터 메뉴를 따른다. */
export const REPORT_STATUSES = ["PENDING", "REVIEWED", "RESOLVED"] as const;
