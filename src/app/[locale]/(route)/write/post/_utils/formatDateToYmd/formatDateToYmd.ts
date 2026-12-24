/**
 * 날짜를 브라우저 시간대 기준 `YYYY-MM-DD` 문자열로 바꿉니다. FI-FE `formatDateToYmd`와 같습니다.
 *
 * @param date - 바꿀 날짜
 * @returns `YYYY-MM-DD` 형식 문자열
 *
 * @example
 * ```ts
 * formatDateToYmd(new Date(2026, 6, 22)); // "2026-07-22"
 * ```
 */
const formatDateToYmd = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
};

export default formatDateToYmd;
