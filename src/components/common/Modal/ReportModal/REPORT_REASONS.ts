/** 신고 사유. 값은 신고 API의 `reportType`이고, 문구는 `ReportReasons` 번역 네임스페이스의 같은 키다. 순서는 Figma 신고 사유 목록을 따른다. */
export const REPORT_REASONS = [
  "IRRELEVANT_CONTENT",
  "DUPLICATE",
  "SPAM",
  "OFFENSIVE_LANGUAGE",
  "EXTORTION",
  "FALSE_CLAIM",
  "ETC",
] as const;

export type ReportReason = (typeof REPORT_REASONS)[number];
