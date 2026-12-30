/** 활동 종류별 동그라미 아이콘과 배경색. 활동 제목은 `MyPageActivityList` 번역 네임스페이스의 `activity.{종류}` 키다. */
export const ACTIVITY_STYLE = {
  POST: { icon: "Post", background: "bg-notificationBlue" },
  COMMENT: { icon: "Comment", background: "bg-notificationGrey" },
  FAVORITE: { icon: "EmptyStar", background: "bg-notificationYellow" },
  INQUIRY_RECEIVED: { icon: "Inquiry", background: "bg-notificationGrey" },
  INQUIRY_ANSWERED: { icon: "InquiryAnswered", background: "bg-notificationBrand" },
  REPORT_RECEIVED: { icon: "Report", background: "bg-notificationGrey" },
  REPORT_ANSWERED: { icon: "Report", background: "bg-notificationBrand" },
  NOTIFICATION_SETTING: { icon: "Alert", background: "bg-notificationGrey" },
} as const;

/**
 * 필터 모달의 유형 선택지. 첫 값이 기본값이고, 라벨은 `MyPageActivityList`의 `type.{값}` 키다.
 * 문의와 신고는 접수와 답변을 함께 보여 주므로, 활동 종류의 앞부분과 같은 값을 쓴다.
 */
export const ACTIVITY_TYPE_FILTERS = [
  "ALL",
  "POST",
  "COMMENT",
  "FAVORITE",
  "INQUIRY",
  "REPORT",
] as const;
