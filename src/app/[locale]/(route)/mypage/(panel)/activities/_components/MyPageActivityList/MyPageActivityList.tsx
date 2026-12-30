"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Period } from "@/components";
import { MyPagePeriodFilter, MyPageSearch } from "../../../../_components";
import { isInPeriod } from "../../../../_utils/isInPeriod/isInPeriod";
import type { ActivityTypeFilterValue, MyPageActivity } from "../../_types/MyPageActivity";
import { groupActivitiesByDate } from "../../_utils/groupActivitiesByDate/groupActivitiesByDate";
import ActivityEmpty from "./_internal/ActivityEmpty/ActivityEmpty";
import ActivityItem from "./_internal/ActivityItem/ActivityItem";
import ActivityTypeFilter from "./_internal/ActivityTypeFilter/ActivityTypeFilter";

/**
 * 내 활동 내역 화면의 검색창, 기간과 유형 필터, 날짜별 활동 목록입니다.
 *
 * @remarks
 * - 검색어, 기간, 유형은 이 컴포넌트가 들고 있다가 `activities`에 바로 적용합니다. 검색은 활동 대상(게시글 제목, 댓글 내용 등)만 봅니다.
 * - 조건에 맞는 활동이 없을 때도 활동이 없을 때의 안내를 보여 줍니다. 검색 결과가 없을 때의 화면은 시안에 없습니다.
 *
 * @param activities - 거르기 전 전체 활동
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageActivityList activities={activities} />
 * ```
 */
const MyPageActivityList = ({ activities }: { activities: MyPageActivity[] }) => {
  const t = useTranslations("MyPageActivityList");
  const [keyword, setKeyword] = useState("");
  const [period, setPeriod] = useState<Period>();
  const [typeFilter, setTypeFilter] = useState<ActivityTypeFilterValue>("ALL");

  // TODO(지권): 활동 내역 API를 옮길 때 화면에서 거르지 않고 검색어, 기간, 유형을 요청 값으로 보낸다.
  const groups = groupActivitiesByDate(
    activities.filter(
      ({ type, content = "", createdAt }) =>
        content.includes(keyword) &&
        isInPeriod(createdAt, period) &&
        (typeFilter === "ALL" || type.startsWith(typeFilter))
    )
  );

  return (
    <>
      <div className="mt-8">
        <MyPageSearch onSearch={setKeyword} />
      </div>

      <div role="group" aria-label={t("filterLabel")} className="mb-2 mt-[18px] flex gap-3">
        <MyPagePeriodFilter period={period} onChange={setPeriod} />
        <ActivityTypeFilter value={typeFilter} onChange={setTypeFilter} />
      </div>

      {groups.length > 0 ? (
        groups.map(([date, items]) => (
          <section key={date} className="flex flex-col gap-7 p-5">
            <h2 className="text-h3-semibold text-layout-header-default">
              <time dateTime={date}>{date.replaceAll("-", ".")}</time>
            </h2>
            <ol>
              {items.map((activity) => (
                <ActivityItem key={activity.activityId} activity={activity} />
              ))}
            </ol>
          </section>
        ))
      ) : (
        <ActivityEmpty />
      )}
    </>
  );
};

export default MyPageActivityList;
