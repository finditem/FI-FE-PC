/** `getChatDateParts`가 돌려주는 요일 키. 메시지 파일의 요일 문구 키와 같다. */
const WEEKDAY_KEYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] as const;

/**
 * 메시지를 보낸 날을 날짜 구분 문구에 넣을 값으로 나눕니다.
 *
 * @remarks
 * - 월과 일은 Figma `2025. 10. 07 화요일`처럼 두 자리로 맞춥니다.
 * - `key`는 같은 날인지 비교하는 데 씁니다. 앞 메시지와 `key`가 다르면 날짜 구분을 넣습니다.
 * - 브라우저와 서버의 현지 시간대로 계산합니다.
 *
 * @param isoString - 메시지를 보낸 시각(ISO 8601)
 * @returns 같은 날 비교용 `key`, 문구용 `year`, `month`, `day`, 요일 키 `weekday`
 *
 * @author suhyeon
 *
 * @example
 * ```ts
 * getChatDateParts("2025-10-07T10:10:00");
 * // { key: "2025-10-07", year: "2025", month: "10", day: "07", weekday: "TUE" }
 * ```
 */
const getChatDateParts = (isoString: string) => {
  const date = new Date(isoString);
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return { key: `${year}-${month}-${day}`, year, month, day, weekday: WEEKDAY_KEYS[date.getDay()] };
};

export default getChatDateParts;
