const DAYS_IN_WEEK = 7;

/**
 * 월 그리드 달력에 그릴 주 단위 날짜 배열을 만듭니다. FI-FE `buildCalendarWeeks`를 date-fns 없이 옮겼습니다.
 *
 * @remarks
 * - 주는 일요일에 시작합니다.
 * - 첫 주와 마지막 주에는 앞뒤 달의 날짜가 섞입니다. 어느 달인지는 `getMonth()`로 구분하세요.
 * - FI-FE는 항상 6주를 그리지만, PC Figma(`popup_cal(desktop)`)는 그 달이 걸친 주만 그려 4~6주를 반환합니다.
 *
 * @param year - 연도 (예: 2026)
 * @param month - 1부터 시작하는 월 (예: 7)
 * @returns 주 배열. 각 주는 길이 7의 `Date` 배열입니다.
 *
 * @example
 * ```ts
 * const weeks = buildCalendarWeeks(2026, 7);
 * // weeks[0][0] → 2026-06-28 (일요일), weeks.length → 5
 * ```
 */
const buildCalendarWeeks = (year: number, month: number): Date[][] => {
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const weekCount = Math.ceil((firstDayOfWeek + daysInMonth) / DAYS_IN_WEEK);

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from(
      { length: DAYS_IN_WEEK },
      (_, day) => new Date(year, month - 1, 1 - firstDayOfWeek + week * DAYS_IN_WEEK + day)
    )
  );
};

export default buildCalendarWeeks;
