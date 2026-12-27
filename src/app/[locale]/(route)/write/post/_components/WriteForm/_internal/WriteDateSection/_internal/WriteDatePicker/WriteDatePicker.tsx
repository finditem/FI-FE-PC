"use client";

import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Button, Icon } from "@/components";
import { useModalBackdrop, useModalLockAndEsc } from "@/hooks";
import { cn } from "@/utils";
import { WRITE_DATE_MIN_YEAR } from "../../../../../../_constants/WRITE_CONST";
import buildCalendarWeeks from "../../../../../../_utils/buildCalendarWeeks/buildCalendarWeeks";

interface WriteDatePickerProps {
  /** 폼에 들어 있는 `YYYY-MM-DD` 날짜. 비어 있으면 오늘을 고른 채로 엽니다. */
  value: string;
  /** 선택완료를 눌렀을 때 달력에서 고른 날짜를 넘깁니다. */
  onSelect: (date: Date) => void;
  /** 취소 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
}

/** 이전·다음 달 화살표 버튼. 켜져 있으면 초록, 더 갈 수 없으면 회색이다. */
const ARROW_BUTTON_STYLE =
  "size-9 text-glassGreen-500 flex-center disabled:cursor-not-allowed disabled:text-layout-body-default";

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const parseYmd = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/**
 * 글쓰기 폼 날짜 선택칸을 누르면 열리는 달력 모달입니다. Figma `popup_cal(desktop)`의 `Variant2`를 따릅니다.
 *
 * @remarks
 * - `document.body`에 포털로 그려 화면을 어둡게 덮고, 390px 카드를 가운데에 띄웁니다. 열려 있는 동안 페이지 스크롤을 막습니다.
 * - 고른 날짜는 선택완료를 누르기 전까지 달력 안에서만 바뀝니다. 취소, 배경 클릭, Esc 키로 닫으면 버립니다.
 * - 오늘 이후의 날짜와 앞뒤 달의 날짜는 흐리게 그리고 누르지 못하게 막습니다. 다음 달 화살표는 오늘이 있는 달에서, 이전 달 화살표는 `WRITE_DATE_MIN_YEAR`년 1월에서 꺼집니다.
 * - 글자 크기와 줄 간격은 Figma의 (11/23) 변경 메모(날짜·요일 16px, 연·월 20px, 줄 간격 6px)를 따릅니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다. 사용자 동작 뒤에만 열리므로 서버 렌더링 중에 포털을 만들지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isOpen && <WriteDatePicker value={date} onSelect={handleSelect} onClose={() => setIsOpen(false)} />}
 * ```
 */
const WriteDatePicker = ({ value, onSelect, onClose }: WriteDatePickerProps) => {
  const t = useTranslations("WriteDatePicker");
  const titleId = useId();
  const weekdays = t.raw("weekdays") as string[];
  const today = new Date();
  const [selected, setSelected] = useState(() => (value ? parseYmd(value) : today));
  const [view, setView] = useState({
    year: selected.getFullYear(),
    month: selected.getMonth() + 1,
  });
  const onBackdropMouseDown = useModalBackdrop({ onClose });

  useModalLockAndEsc({ isOpen: true, onClose });

  const isFirstMonth = view.year === WRITE_DATE_MIN_YEAR && view.month === 1;
  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth() + 1;

  const moveMonth = (step: number) => {
    const moved = new Date(view.year, view.month - 1 + step, 1);
    setView({ year: moved.getFullYear(), month: moved.getMonth() + 1 });
  };

  return createPortal(
    <div
      onMouseDown={onBackdropMouseDown}
      className="fixed inset-0 z-50 bg-dimTransparent flex-center"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex w-[390px] flex-col gap-6 rounded-[12px] bg-white p-8"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <h2
              id={titleId}
              aria-live="polite"
              className="text-[20px] font-semibold leading-6 text-labelsVibrant-primary"
            >
              {t("monthTitle", { year: view.year, month: view.month })}
            </h2>
            <span className="flex items-center">
              <button
                type="button"
                onClick={() => moveMonth(-1)}
                disabled={isFirstMonth}
                aria-label={t("prevMonth")}
                className={ARROW_BUTTON_STYLE}
              >
                <Icon name="ChevronDown" size={32} className="rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => moveMonth(1)}
                disabled={isCurrentMonth}
                aria-label={t("nextMonth")}
                className={ARROW_BUTTON_STYLE}
              >
                <Icon name="ChevronDown" size={32} className="-rotate-90" />
              </button>
            </span>
          </div>

          <div role="grid" aria-labelledby={titleId} className="flex flex-col gap-1.5">
            <div role="row" className="grid grid-cols-7 gap-x-2">
              {weekdays.map((weekday) => (
                <span
                  key={weekday}
                  role="columnheader"
                  className="h-10 text-body1-medium text-labelsVibrant-tertiary flex-center"
                >
                  {weekday}
                </span>
              ))}
            </div>

            {buildCalendarWeeks(view.year, view.month).map((week) => (
              <div role="row" key={week[0].toISOString()} className="grid grid-cols-7 gap-x-2">
                {week.map((date) => {
                  const isDisabled = date.getMonth() !== view.month - 1 || date > today;
                  const isSelected = isSameDay(date, selected);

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
                        onClick={() => setSelected(date)}
                        className={cn(
                          "h-10 w-full rounded-[10px] text-body1-semibold flex-center",
                          "disabled:cursor-not-allowed disabled:text-body1-medium disabled:text-labelsVibrant-tertiary",
                          isSelected
                            ? "text-brand-strongUseThis-default bg-fill-brand-subtle-default"
                            : "text-layout-header-default"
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
        </div>

        {/* 공통 Button의 좌우 padding이 flex 기준 너비에 더해지므로, 2열 grid로 두 버튼 너비를 똑같이 맞춘다. */}
        <div className="grid grid-cols-2 gap-2">
          {/* TODO(수현): Figma 취소 버튼의 호버 변형(142:2175) 값을 확인하면 hover·active 색을 맞춘다. */}
          <Button
            ignoreBase
            onClick={onClose}
            className="h-12 rounded-[10px] text-body1-semibold text-neutral-normal-default transition-colors duration-150 bg-fill-neutral-subtle-default flex-center hover:bg-fill-neutral-subtle-hover active:bg-fill-neutral-subtle-pressed"
          >
            {t("cancel")}
          </Button>
          <Button
            size="big"
            onClick={() => onSelect(selected)}
            className="shadow-[0_0_1px_rgba(0,0,0,0.05),0_4px_4px_rgba(0,0,0,0.08)]"
          >
            {t("confirm")}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default WriteDatePicker;
