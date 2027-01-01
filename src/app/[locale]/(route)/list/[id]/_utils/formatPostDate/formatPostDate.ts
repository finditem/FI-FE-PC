const MS_IN_MINUTE = 60 * 1000;
const MS_IN_HOUR = 60 * MS_IN_MINUTE;
const MS_IN_DAY = 24 * MS_IN_HOUR;

const DAYS_IN_WEEK = 7;
const DAYS_IN_MONTH = 30;
const DAYS_IN_YEAR = 365;

export interface PostDateLabels {
  /** 1시간 미만 */
  minutesAgo: (minutes: number) => string;
  /** 1시간 이상 1일 미만 */
  hoursAgo: (hours: number) => string;
  /** 1일 이상 7일 미만 */
  daysAgo: (days: number) => string;
  /** 7일 이상 30일 미만 */
  weeksAgo: (weeks: number) => string;
  /** 30일 이상 365일 미만 */
  monthsAgo: (months: number) => string;
  /** 365일 이상 */
  yearsAgo: (years: number) => string;
}

/**
 * 게시글 등록 시각을 경과 시간 라벨로 만듭니다. FI-FE `formatPostDate`의 구간 규칙을 그대로 따릅니다.
 *
 * @remarks
 * - 1시간 미만 `N분 전`, 1일 미만 `N시간 전`, 7일 미만 `N일 전`, 30일 미만 `N주 전`, 365일 미만 `N개월 전`, 그 뒤로는 `N년 전`입니다.
 * - 1분 미만과 미래 시각(서버와 브라우저의 시계 차이)은 `1분 전`으로 보여 줍니다. 오래된 글도 절대 날짜로 바꾸지 않습니다.
 * - 이 함수는 구간만 나누고 문구는 갖지 않습니다. 화면에서는 번역 문구를 넘겨주는 `useFormatPostDate`를 씁니다.
 * - 날짜를 읽지 못하면 빈 문자열을 돌려줍니다.
 *
 * @param date - 게시글 `createdAt`(ISO 8601)
 * @param labels - 구간별 라벨
 *
 * @returns 경과 시간 라벨 또는 빈 문자열
 *
 * @example
 * ```ts
 * formatPostDate("2026-12-24T10:00:00+09:00", labels); // 결과: "6일 전"
 * ```
 */
export const formatPostDate = (date: string, labels: PostDateLabels) => {
  const targetTime = new Date(date).getTime();
  if (Number.isNaN(targetTime)) return "";

  const diffMs = Math.max(0, Date.now() - targetTime);

  if (diffMs < MS_IN_HOUR) return labels.minutesAgo(Math.max(1, Math.floor(diffMs / MS_IN_MINUTE)));
  if (diffMs < MS_IN_DAY) return labels.hoursAgo(Math.floor(diffMs / MS_IN_HOUR));

  const diffDays = Math.floor(diffMs / MS_IN_DAY);

  if (diffDays < DAYS_IN_WEEK) return labels.daysAgo(diffDays);
  if (diffDays < DAYS_IN_MONTH) return labels.weeksAgo(Math.floor(diffDays / DAYS_IN_WEEK));
  if (diffDays < DAYS_IN_YEAR) return labels.monthsAgo(Math.floor(diffDays / DAYS_IN_MONTH));

  return labels.yearsAgo(Math.floor(diffDays / DAYS_IN_YEAR));
};
