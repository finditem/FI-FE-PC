"use client";

import { KeyboardEvent, ReactNode, useEffect, useState } from "react";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import { cn } from "@/utils";
import "swiper/css";

/**
 * 세로로 굴려서 값을 고르는 휠 피커입니다.
 *
 * @remarks
 * - 가운데 슬라이드가 선택 값이며, 슬라이드가 멈출 때 `onSelected`가 호출됩니다.
 * - `selected`가 밖에서 바뀌면 해당 위치로 스크롤합니다. controlled 방식으로 동작합니다.
 * - 가운데 강조는 `variant`로 고릅니다. `overlay`는 위아래를 흐리게 덮고, `pill`은 가운데에 알약 배경을 깝니다. `plain`은 강조를 그리지 않아, 휠 여러 개에 걸친 강조를 부모가 직접 그릴 때 씁니다.
 * - 키보드로는 휠에 포커스를 둔 뒤 위·아래 방향키로 하나씩, Home·End로 처음과 끝으로 옮깁니다. `spinbutton` 규칙대로 위 방향키가 값을 키웁니다.
 * - 스크린 리더는 슬라이드 대신 현재 값만 읽습니다. `renderLabel`이 문자열을 돌려주면 그 문구로 읽고, 아니면 숫자로 읽습니다.
 * - 값이 숫자가 아닌 문자열로 보여야 하면 `renderLabel`로 표시만 바꿉니다. 내부 값은 항상 숫자입니다.
 * - FI-FE `DateWheel`을 그대로 옮겼습니다. PC 리포에는 swiper 기본 스타일을 불러오는 곳이 없어 이 파일에서 `swiper/css`를 불러옵니다.
 *
 * @author suhyeon
 * @author jikwon (공통 컴포넌트로 분리, pill·plain 변형 추가)
 */

/** 배경 강조가 없어 고른 값도 다른 값과 글자색이 같은 변형(overlay, plain)의 슬라이드 글자 */
const BASE_SLIDE_STYLE = "text-h2-regular text-layout-header-default";

/** 변형별 모양. 높이와 간격은 슬라이드 5개가 보이도록 맞춘 값입니다. */
const VARIANT_STYLES = {
  overlay: { className: "h-[140px]", spaceBetween: 8, slideClassName: BASE_SLIDE_STYLE },
  pill: {
    className: "h-[156px]",
    spaceBetween: 4,
    slideClassName:
      "text-h2-medium text-labelsVibrant-tertiary [&.swiper-slide-active]:text-labelsVibrant-primary",
  },
  plain: { className: "h-[142px]", spaceBetween: 8, slideClassName: BASE_SLIDE_STYLE },
} as const;

/** 키보드 포커스 테두리. 부모가 휠 위에 덮는 강조 막보다 앞에 보이도록 가상 요소로 그린다. */
const FOCUS_STYLE =
  "relative outline-none after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[10px] after:ring-inset focus-visible:after:ring-2 focus-visible:after:ring-flatGreen-500";

interface DateWheelProps {
  /** 굴려서 고를 값 목록 */
  dateArray: number[];
  /** 현재 선택된 값 */
  selected: number;
  /** 선택 값 변경 핸들러 */
  onSelected: (value: number) => void;
  /** 값 뒤에 붙일 단위 (예: `년`, `월`). `renderLabel`을 넘기면 무시됩니다. */
  label?: string;
  /** 값을 화면에 표시할 방법. 넘기지 않으면 `값 + label`로 표시합니다. */
  renderLabel?: (value: number) => ReactNode;
  /** 가운데 강조 방식 (default: "overlay") */
  variant?: "overlay" | "pill" | "plain";
  /** 휠 전체에 적용할 클래스 */
  className?: string;
  /** 접근성을 위한 휠 설명 */
  ariaLabel?: string;
}

/**
 * @example
 * ```tsx
 * <DateWheel dateArray={years} selected={year} onSelected={setYear} label="년" />
 *
 * <DateWheel
 *   dateArray={monthValues}
 *   selected={monthValue}
 *   onSelected={setMonthValue}
 *   renderLabel={(value) => `${toYear(value)}년 ${toMonth(value)}월`}
 *   variant="pill"
 * />
 * ```
 */

const DateWheel = ({
  dateArray,
  selected,
  onSelected,
  label,
  renderLabel,
  variant = "overlay",
  className,
  ariaLabel,
}: DateWheelProps) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const variantStyle = VARIANT_STYLES[variant];
  const selectedLabel = renderLabel ? renderLabel(selected) : `${selected}${label ?? ""}`;

  useEffect(() => {
    if (swiperInstance && !swiperInstance.destroyed) {
      const index = dateArray.indexOf(selected);
      if (index !== -1 && swiperInstance.activeIndex !== index) {
        swiperInstance.slideTo(index);
      }
    }
  }, [selected, dateArray, swiperInstance]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = dateArray.indexOf(selected);
    const lastIndex = dateArray.length - 1;
    const nextIndexByKey: Record<string, number> = {
      ArrowUp: Math.min(index + 1, lastIndex),
      ArrowDown: Math.max(index - 1, 0),
      Home: 0,
      End: lastIndex,
    };
    const nextIndex = nextIndexByKey[event.key];

    if (nextIndex === undefined) return;

    // 방향키로 모달이나 페이지가 함께 스크롤되지 않게 한다.
    event.preventDefault();
    if (nextIndex !== index) onSelected(dateArray[nextIndex]);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden flex-center",
        FOCUS_STYLE,
        variantStyle.className,
        className
      )}
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={dateArray[0]}
      aria-valuemax={dateArray[dateArray.length - 1]}
      aria-valuenow={selected}
      aria-valuetext={typeof selectedLabel === "string" ? selectedLabel : undefined}
      onKeyDown={handleKeyDown}
    >
      <Swiper
        aria-hidden={true}
        direction="vertical"
        slidesPerView={5}
        centeredSlides={true}
        onSwiper={setSwiperInstance}
        onSlideChange={(swiper) => onSelected(dateArray[swiper.activeIndex])}
        initialSlide={dateArray.indexOf(selected)}
        className="h-full w-full"
        modules={[Mousewheel]}
        mousewheel={{
          forceToAxis: true, // 세로 스크롤만 허용
          sensitivity: 0.5, // 휠 감도 조절
          thresholdDelta: 10, // 작은 떨림 무시
        }}
        spaceBetween={variantStyle.spaceBetween}
      >
        {variant === "overlay" && (
          <>
            {/* 중앙 선택 영역 강조를 위한 오버레이 */}
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-[40%] w-full border-b border-neutral-normal-default bg-white opacity-50" />
            <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[40%] w-full border-t border-neutral-normal-default bg-white opacity-50" />
          </>
        )}
        {variant === "pill" && (
          /* 가운데 한 줄에만 깔리는 알약 배경입니다. 슬라이드보다 높아 위아래로 조금 넘칩니다. */
          <div className="pointer-events-none absolute left-0 top-1/2 z-0 h-[37px] w-full -translate-y-1/2 rounded-full bg-flatGreen-200/15" />
        )}

        {dateArray.map((item) => (
          <SwiperSlide
            key={item}
            className={cn(
              "z-10 flex w-full items-center justify-center transition-colors",
              "cursor-default select-none",
              variantStyle.slideClassName
            )}
          >
            <div className="flex-center">
              {renderLabel ? (
                renderLabel(item)
              ) : (
                <>
                  {item}
                  {label && <span>{label}</span>}
                </>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DateWheel;
