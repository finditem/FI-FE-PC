/**
 * 신고 대상 종류입니다. FI-FE `ReportType`의 신고 API 값과 같습니다.
 * - POST: 게시글
 * - COMMENT: 댓글
 * - USER: 사용자
 * - CHAT: 채팅방
 */
export type ReportTargetType = "POST" | "COMMENT" | "USER" | "CHAT";
