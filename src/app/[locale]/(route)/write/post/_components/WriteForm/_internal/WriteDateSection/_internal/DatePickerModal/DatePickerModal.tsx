"use client";

import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Button, Icon } from "@/components";
import { useModalBackdrop, useModalLockAndEsc } from "@/hooks";
import { cn } from "@/utils";
import { WRITE_DATE_MIN_YEAR } from "../../../../../../_constants/WRITE_CONST";
import CalendarGrid from "../CalendarGrid/CalendarGrid";
import MonthWheel from "../MonthWheel/MonthWheel";

interface DatePickerModalProps {
  /** 폼에 들어 있는 날짜. 없으면 오늘을 고른 채로 엽니다. */
  selectedDate: Date | null;
  /** 선택완료를 눌렀을 때 달력에서 고른 날짜를 넘깁니다. */
  onSelect: (date: Date) => void;
  /** 취소 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
}

/** 화살표를 감싸는 정사각 버튼 크기입니다. 아이콘보다 커서 누르는 영역을 넓힙니다. */
const ARROW_BUTTON_STYLE =
  "size-9 text-brand-normal-default flex-center disabled:text-neutral-normal-placeholder";

/**
 * 글쓰기 폼 날짜 선택칸을 누르면 열리는 달력 모달입니다. FI-FE `DatePickerModal`을 따릅니다.
 *
 * @remarks
 * - 기본은 월 그리드이고, 제목을 누르면 연·월 휠로 바뀝니다.
 * - 오늘 이후의 날짜는 고를 수 없고, 하한은 `WRITE_DATE_MIN_YEAR`년 1월입니다.
 * - FI-FE는 날짜를 누르면 바로 닫지만, PC는 Figma `popup_cal(desktop)`대로 아래 취소·선택완료 버튼이 있습니다.
 *   고른 날짜는 선택완료를 누르기 전까지 모달 안에서만 바뀌고, 취소·배경 클릭·Esc 키로 닫으면 버립니다.
 * - PC는 Figma (11/23) 메모대로 연·월 제목이 FI-FE(18px)보다 큰 20px입니다.
 * - `document.body`에 포털로 그립니다. 열릴 때만 그리도록 부모에서 조건부로 렌더링해, 서버 렌더링 중에 포털을 만들지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isOpen && <DatePickerModal selectedDate={date} onSelect={handleSelect} onClose={close} />}
 * ```
 */
const DatePickerModal = ({ selectedDate, onSelect, onClose }: DatePickerModalProps) => {
  const t = useTranslations("DatePickerModal");
  const titleId = useId();
  const monthLabels = t.raw("months") as string[];
  const today = new Date();
  const [selected, setSelected] = useState(selectedDate ?? today);
  const [isWheelOpen, setIsWheelOpen] = useState(false);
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
        className="flex w-fit flex-col gap-6 rounded-[12px] bg-white p-5"
      >
        <div className={cn("flex w-[316px] flex-col", isWheelOpen ? "gap-[14px]" : "gap-1")}>
          <div className="flex items-center justify-between">
            <button
              id={titleId}
              type="button"
              onClick={() => setIsWheelOpen((prev) => !prev)}
              aria-expanded={isWheelOpen}
              className={cn(
                "flex items-center text-[20px] font-semibold leading-[1.4]",
                // 휠이 열리면 제목이 초록으로 바뀐다. (FI-FE 13385:146077의 [Fg]/Brand/Normal/Default #0aa874)
                isWheelOpen ? "text-flatGreen-500" : "text-labelsVibrant-primary"
              )}
            >
              {t("monthTitle", { year: view.year, month: monthLabels[view.month - 1] })}
              <span className="size-9 flex-center">
                <Icon
                  name={isWheelOpen ? "ArrowDown" : "ArrowRightSmall"}
                  size={24}
                  className="text-brand-normal-default"
                />
              </span>
            </button>

            {!isWheelOpen && (
              <span className="flex items-center">
                <button
                  type="button"
                  onClick={() => moveMonth(-1)}
                  disabled={isFirstMonth}
                  aria-label={t("prevMonth")}
                  className={ARROW_BUTTON_STYLE}
                >
                  <Icon name="ArrowLeftSmall" size={32} />
                </button>
                <button
                  type="button"
                  onClick={() => moveMonth(1)}
                  disabled={isCurrentMonth}
                  aria-label={t("nextMonth")}
                  className={ARROW_BUTTON_STYLE}
                >
                  <Icon name="ArrowRightSmall" size={32} />
                </button>
              </span>
            )}
          </div>

          {isWheelOpen ? (
            <MonthWheel
              year={view.year}
              month={view.month}
              minYear={WRITE_DATE_MIN_YEAR}
              maxDate={today}
              onChange={setView}
            />
          ) : (
            <CalendarGrid
              year={view.year}
              month={view.month}
              selectedDate={selected}
              maxDate={today}
              onSelectDate={setSelected}
            />
          )}
        </div>

        {!isWheelOpen && (
          // 공통 Button의 좌우 padding이 flex 기준 너비에 더해지므로, 2열 grid로 두 버튼 너비를 똑같이 맞춘다.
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
        )}
      </div>
    </div>,
    document.body
  );
};

export default DatePickerModal;
