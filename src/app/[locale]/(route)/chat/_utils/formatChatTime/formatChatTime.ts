/**
 * 메시지를 보낸 시각을 말풍선 옆에 쓰는 `HH:mm`(24시간)으로 바꿉니다. Figma `10:10` 표기를 따릅니다.
 *
 * @param isoString - 메시지를 보낸 시각(ISO 8601)
 * @returns 두 자리 시와 분을 쌍점으로 이은 문자열
 *
 * @author suhyeon
 *
 * @example
 * ```ts
 * formatChatTime("2025-10-07T09:05:00"); // "09:05"
 * ```
 */
const formatChatTime = (isoString: string) => {
  const date = new Date(isoString);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};

export default formatChatTime;
