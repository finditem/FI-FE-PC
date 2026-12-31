/** 문의 처리 상태. 값은 문의 API의 `status`이고, 문구는 `MyPageInquiries.status`의 같은 키다. 순서는 Figma 상태 필터 메뉴를 따른다. */
export const INQUIRY_STATUSES = ["RECEIVED", "PENDING", "ANSWERED"] as const;
