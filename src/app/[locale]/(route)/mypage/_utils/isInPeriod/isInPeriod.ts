import type { Period } from "@/components";

/**
 * 등록일이 기간 필터 안에 있는지 확인합니다. 시작일과 종료일도 기간에 포함합니다.
 *
 * @remarks
 * 시각의 날짜 부분(`YYYY-MM-DD`)만 글자로 비교하므로, `createdAt`은 화면에 보이는 날짜와 같은 시간대여야 합니다.
 *
 * @param createdAt - 등록 시각(ISO 8601)
 * @param period - 적용한 기간. 없으면 항상 `true`입니다.
 *
 * @returns 기간 안이면 `true`
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * isInPeriod("2025-11-11T18:00:00+09:00", { startDate: "2025-11-01", endDate: "2025-11-11" }); // true
 * ```
 */
export const isInPeriod = (createdAt: string, period?: Period) => {
  const date = createdAt.slice(0, 10);

  return !period || (date >= period.startDate && date <= period.endDate);
};
