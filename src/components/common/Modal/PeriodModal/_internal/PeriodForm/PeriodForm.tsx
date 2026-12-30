"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/utils";
import Button from "../../../../Buttons/Button/Button";
import Filter from "../../../../Buttons/Filter/Filter";
import DateWheel from "../../../../DateWheel/DateWheel";
import type { Period } from "../../PeriodModalTypes";

interface DateParts {
  year: number;
  month: number;
  day: number;
}

/** 고를 수 있는 첫 연도. FI-FE와 같다. */
const MIN_YEAR = 2025;

const PERIOD_FIELDS = ["startDate", "endDate"] as const;

/** 휠의 가운데 줄만 남기고 위아래를 흐리게 덮는 막. 아래쪽 막은 Figma 그라데이션을 그대로 쓰고, 위쪽 막은 뒤집어 쓴다. */
const FADE_STYLE = "pointer-events-none absolute inset-x-0 z-10 border-[#cfcfcf]";
const FADE_STOPS =
  "rgba(255,255,255,0.8) 15%, rgba(255,255,255,0.85) 55%, rgba(255,255,255,0.9) 81%, rgba(255,255,255,0.95) 100%";
const FADES = [
  { className: "top-0 h-[70px] border-b", direction: "to top" },
  { className: "bottom-0 h-[69px] border-t", direction: "to bottom" },
] as const;

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

const toParts = (date: Date): DateParts => ({
  year: date.getFullYear(),
  month: date.getMonth() + 1,
  day: date.getDate(),
});

const formatYmd = ({ year, month, day }: DateParts) =>
  [year, String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-");

/** 그해에 고를 수 있는 마지막 달. 올해는 이번 달까지다. */
const getLastMonth = (year: number, today: DateParts) => (year === today.year ? today.month : 12);

/** 그달에 고를 수 있는 마지막 날. 이번 달은 오늘까지다. */
const getLastDay = (year: number, month: number, today: DateParts) =>
  year === today.year && month === today.month ? today.day : new Date(year, month, 0).getDate();

/** 월과 일이 그해, 그달에 고를 수 있는 범위를 넘으면 가장 가까운 값으로 맞춘다. */
const clampMonthAndDay = ({ year, month, day }: DateParts, today: DateParts): DateParts => {
  const nextMonth = Math.min(Math.max(month, 1), getLastMonth(year, today));
  const nextDay = Math.min(Math.max(day, 1), getLastDay(year, nextMonth, today));

  return { year, month: nextMonth, day: nextDay };
};

/**
 * 밖에서 받은 날짜를 휠에서 고를 수 있는 날짜로 바꾼다. 주소 쿼리처럼 믿을 수 없는 값이 올 수 있어,
 * 형식이 다르거나 오늘 이후면 오늘로, 첫 연도보다 이르면 그해 1월 1일로 맞춘다.
 */
const toSelectableDate = (value: string | undefined, today: DateParts): DateParts => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value > formatYmd(today)) return today;

  const [year, month, day] = value.split("-").map(Number);
  if (year < MIN_YEAR) return { year: MIN_YEAR, month: 1, day: 1 };

  return clampMonthAndDay({ year, month, day }, today);
};

interface PeriodFormProps {
  /** 모달 제목 요소의 id */
  titleId: string;
  /** 이미 적용된 기간 */
  period?: Period;
  /** 적용하기를 눌렀을 때 고른 기간을 넘깁니다. */
  onApply: (period: Period) => void;
}

/**
 * 기간 설정 모달의 내용입니다. 모달이 열릴 때만 그려져 매번 적용된 기간에서 다시 시작합니다.
 *
 * @remarks
 * - 연·월을 바꿔 고를 수 없는 날짜가 되면(2월 30일, 오늘 이후) 고를 수 있는 마지막 월·일로 맞춥니다.
 * - 시작일과 종료일은 휠을 함께 쓰지 않고 `key`로 새로 그립니다. 전환할 때 휠이 굴러가며 이전 날짜를 덮어쓰지 않게 하기 위해서입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <PeriodForm titleId={titleId} period={period} onApply={handleApply} />
 * ```
 */
const PeriodForm = ({ titleId, period, onApply }: PeriodFormProps) => {
  const t = useTranslations("PeriodModal");
  const { addToast } = useToast();
  const [today] = useState(() => toParts(new Date()));
  const [activeField, setActiveField] = useState<keyof Period>("startDate");
  const [dates, setDates] = useState<Record<keyof Period, DateParts>>({
    startDate: toSelectableDate(period?.startDate, today),
    endDate: toSelectableDate(period?.endDate, today),
  });
  const { year, month, day } = dates[activeField];

  const changeDate = (changed: Partial<DateParts>) => {
    setDates((prev) => ({
      ...prev,
      [activeField]: clampMonthAndDay({ ...prev[activeField], ...changed }, today),
    }));
  };

  const handleApply = () => {
    const nextPeriod = {
      startDate: formatYmd(dates.startDate),
      endDate: formatYmd(dates.endDate),
    };

    // `YYYY-MM-DD`는 문자열 순서가 날짜 순서와 같다.
    if (nextPeriod.startDate > nextPeriod.endDate) {
      addToast(t("invalidRange"), "warning");
      return;
    }

    onApply(nextPeriod);
  };

  const wheels = [
    { key: "year", dateArray: range(MIN_YEAR, today.year), selected: year },
    { key: "month", dateArray: range(1, getLastMonth(year, today)), selected: month },
    { key: "day", dateArray: range(1, getLastDay(year, month, today)), selected: day },
  ] as const;

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-8">
        <h2 id={titleId} className="text-center text-h2-medium text-layout-header-default">
          {t("title")}
        </h2>

        <div className="flex justify-center gap-3.5">
          {PERIOD_FIELDS.map((field) => (
            <Filter
              key={field}
              variant="filled"
              ariaLabel={t(field)}
              onSelected={field === activeField}
              onClick={() => setActiveField(field)}
              className="w-[122px]"
            >
              {t(field)}
            </Filter>
          ))}
        </div>

        <div className="relative flex h-[170px] items-center px-[22px]">
          {wheels.map(({ key, dateArray, selected }) => (
            <DateWheel
              key={`${activeField}-${key}`}
              variant="plain"
              dateArray={dateArray}
              selected={selected}
              onSelected={(value) => changeDate({ [key]: value })}
              renderLabel={(value) => t(`${key}Label`, { value })}
              ariaLabel={t(`${key}WheelLabel`)}
            />
          ))}
          {FADES.map(({ className, direction }) => (
            <div
              key={direction}
              className={cn(FADE_STYLE, className)}
              style={{ backgroundImage: `linear-gradient(${direction}, ${FADE_STOPS})` }}
            />
          ))}
        </div>
      </div>

      <Button size="big" onClick={handleApply} className="w-full">
        {t("apply")}
      </Button>
    </div>
  );
};

export default PeriodForm;
