"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import buildCalendarWeeks from "../../../../../../_utils/buildCalendarWeeks/buildCalendarWeeks";

interface CalendarGridProps {
  /** 화면에 그릴 연도 */
  year: number;
  /** 화면에 그릴 월 (1부터 시작) */
  month: number;
  /** 선택된 날짜 */
  selectedDate: Date;
  /** 선택 가능한 마지막 날짜 */
  maxDate: Date;
  /** 날짜 선택 핸들러 */
  onSelectDate: (date: Date) => void;
}

/** 요일 줄과 날짜 줄이 함께 쓰는 7열 그리드. PC Figma는 326px 안에 칸 사이를 8px씩 띄운다. */
const ROW_STYLE = "grid grid-cols-7 gap-x-2";

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/**
 * 한 달치 날짜를 7열 그리드로 그리는 컴포넌트입니다. FI-FE `CalendarGrid`를 따릅니다.
 *
 * @remarks
 * - 앞뒤 달의 날짜와 `maxDate` 이후의 날짜는 흐리게 표시하고 `disabled`로 클릭을 막습니다.
 * - 크기와 색은 PC Figma `popup_cal(desktop)` Variant2를 따릅니다. (11/23) 메모대로 날짜·요일은 16px, 줄 간격은 6px입니다.
 * - 그 달이 걸친 주만 그려 4~6줄이 됩니다. Figma가 5줄로 그려져 있어 FI-FE처럼 6줄로 고정하지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CalendarGrid year={2026} month={7} selectedDate={date} maxDate={new Date()} onSelectDate={setDate} />
 * ```
 */
const CalendarGrid = ({ year, month, selectedDate, maxDate, onSelectDate }: CalendarGridProps) => {
  const t = useTranslations("DatePickerModal");
  const weekdays = t.raw("weekdaysShort") as string[];
  const weeks = buildCalendarWeeks(year, month);

  return (
    <div role="grid" aria-label={t("gridLabel")} className="flex flex-col gap-1.5">
      <div role="row" className={ROW_STYLE}>
        {weekdays.map((weekday, index) => (
          <span
            // 영어 요일 약자는 T, S가 겹쳐 순서로 key를 만든다.
            key={index}
            role="columnheader"
            className="h-10 text-body1-medium text-labelsVibrant-tertiary flex-center"
          >
            {weekday}
          </span>
        ))}
      </div>

      {weeks.map((week) => (
        <div role="row" key={week[0].toISOString()} className={ROW_STYLE}>
          {week.map((date) => {
            const isOutsideMonth = date.getMonth() !== month - 1;
            // 앞뒤 달 날짜는 흐리게 보이기만 하는 것이 아니라 실제로도 누르지 못하게 막는다.
            const isDisabled = isOutsideMonth || date > maxDate;
            const isSelected = isSameDay(date, selectedDate);

            return (
              <span role="gridcell" key={date.toISOString()} aria-selected={isSelected}>
                <button
                  type="button"
                  disabled={isDisabled}
                  aria-label={t("dayLabel", {
                    year: date.getFullYear(),
                    month: date.getMonth() + 1,
                    day: date.getDate(),
                  })}
                  onClick={() => onSelectDate(date)}
                  className={cn(
                    "h-10 w-full rounded-[10px] transition-colors flex-center",
                    isDisabled
                      ? "cursor-not-allowed text-body1-medium text-labelsVibrant-tertiary"
                      : cn(
                          "text-body1-semibold",
                          isSelected
                            ? "text-brand-strongUseThis-default bg-fill-brand-subtle-default"
                            : "text-layout-header-default"
                        )
                  )}
                >
                  {date.getDate()}
                </button>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default CalendarGrid;
