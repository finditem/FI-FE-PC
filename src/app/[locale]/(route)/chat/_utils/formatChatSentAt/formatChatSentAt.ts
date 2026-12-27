const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** `ChatListItem` 번역 키와 값. `date`는 번역하지 않고 그대로 보여 줍니다. */
export type ChatSentAtLabel =
  | { key: "now" }
  | { key: "minutesAgo" | "hoursAgo" | "daysAgo"; count: number }
  | { key: "date"; value: string };

/**
 * 채팅 목록의 마지막 메시지 시각을 표기 단위로 나눕니다. 문구는 부르는 쪽에서 번역합니다.
 *
 * @remarks
 * - 1분 미만은 방금 전, 1시간 미만은 N분 전, 하루 미만은 N시간 전, 7일 미만은 N일 전, 그 이상은 `YYYY.MM.DD`입니다.
 * - 날짜는 보는 사람의 시간대 기준입니다.
 *
 * @param sentAt - ISO 8601 문자열
 * @param now - 기준 시각 (default: 현재 시각)
 * @returns 번역 키와 값
 *
 * @example
 * ```ts
 * const label = formatChatSentAt(room.lastMessageSentAt);
 * label.key === "date" ? label.value : t(label.key, label);
 * ```
 */
const formatChatSentAt = (sentAt: string, now = new Date()): ChatSentAtLabel => {
  const date = new Date(sentAt);
  const diff = now.getTime() - date.getTime();

  if (diff < MINUTE) return { key: "now" };
  if (diff < HOUR) return { key: "minutesAgo", count: Math.floor(diff / MINUTE) };
  if (diff < DAY) return { key: "hoursAgo", count: Math.floor(diff / HOUR) };
  if (diff < 7 * DAY) return { key: "daysAgo", count: Math.floor(diff / DAY) };

  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return { key: "date", value: `${date.getFullYear()}.${month}.${day}` };
};

export default formatChatSentAt;
