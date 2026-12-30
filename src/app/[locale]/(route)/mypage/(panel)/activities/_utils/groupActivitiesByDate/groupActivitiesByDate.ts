import type { MyPageActivity } from "../../_types/MyPageActivity";

/**
 * 활동을 최신순으로 정렬하고 날짜별로 묶습니다.
 *
 * @param activities - 묶을 활동 목록. 원본 배열은 바꾸지 않습니다.
 *
 * @returns 날짜(`YYYY-MM-DD`)와 그날의 활동을 담은 쌍의 배열. 최근 날짜가 먼저입니다.
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * groupActivitiesByDate(activities).map(([date, items]) => ...);
 * ```
 */
export const groupActivitiesByDate = (activities: MyPageActivity[]) => {
  const groups = new Map<string, MyPageActivity[]>();

  [...activities]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .forEach((activity) => {
      const date = activity.createdAt.slice(0, 10);
      groups.set(date, [...(groups.get(date) ?? []), activity]);
    });

  return [...groups];
};
