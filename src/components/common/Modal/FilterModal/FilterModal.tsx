"use client";

import { ReactNode, useId } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { useModalBackdrop, useModalLockAndEsc } from "@/hooks";
import { cn } from "@/utils";
import Button from "../../Buttons/Button/Button";
import Icon from "../../Icon/Icon";

/**
 * 필터 버튼을 누르면 화면 가운데에 여는 필터 모달의 틀입니다. Figma 필터 모달(세로형)을 따릅니다.
 *
 * @remarks
 * - 제목과 닫기 버튼, 섹션 영역(`children`), 초기화와 적용하기 버튼을 그립니다. 섹션은 `FilterRegionSearch`, `FilterOptionGroup`을 구분선(`hr`)과 함께 넣습니다.
 * - `document.body`에 포털로 그려 헤더까지 어둡게 덮고, 420px 카드를 화면 가운데에 띄웁니다.
 * - 열려 있는 동안 페이지 스크롤을 막고, 닫기 버튼·배경 클릭·Esc 키로 `onClose`를 호출합니다.
 * - 섹션 영역의 높이는 화면마다 Figma가 달라서 `bodyClassName`으로 넘깁니다. 넘치면 세로로 스크롤되고, 스크롤바는 `pc-scrollbar`로 그립니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다. 사용자 동작 뒤에만 열리므로 서버 렌더링 중에 포털을 만들지 않습니다.
 * - 모달 안에서 고른 값은 부르는 쪽이 들고 있다가 `onApply`에서 반영합니다.
 *
 * @author suhyeon
 */

interface FilterModalProps {
  /** 모달 제목 */
  title: string;
  /** 섹션 영역. 섹션 너비는 Figma(364px)로 고정됩니다. */
  children: ReactNode;
  /** 닫기 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
  /** 초기화 버튼을 눌렀을 때 호출합니다. 모달 안의 값만 기본값으로 되돌립니다. */
  onReset: () => void;
  /** 적용하기 버튼을 눌렀을 때 호출합니다. */
  onApply: () => void;
  /** 섹션 영역의 높이 클래스 (예: `h-[511px]`) */
  bodyClassName?: string;
}

/**
 * @example
 * ```tsx
 * {isOpen && (
 *   <FilterModal title="필터" bodyClassName="h-[418px]" onClose={close} onReset={reset} onApply={apply}>
 *     <FilterRegionSearch region={filters.region} onChange={setRegion} />
 *     <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
 *     <FilterOptionGroup title="정렬" options={sortOptions} value={filters.sort} onChange={setSort} />
 *   </FilterModal>
 * )}
 * ```
 */

const FilterModal = ({
  title,
  children,
  onClose,
  onReset,
  onApply,
  bodyClassName,
}: FilterModalProps) => {
  const t = useTranslations("FilterModal");
  const titleId = useId();
  const onBackdropMouseDown = useModalBackdrop({ onClose });

  useModalLockAndEsc({ isOpen: true, onClose });

  return createPortal(
    <div
      onMouseDown={onBackdropMouseDown}
      className="fixed inset-0 z-50 bg-dimTransparent flex-center"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex w-[420px] flex-col rounded-3xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
      >
        <div className="flex items-center justify-between px-7 py-6">
          <h2 id={titleId} className="text-h3-semibold text-layout-header-default">
            {title}
          </h2>
          <button
            type="button"
            aria-label={t("close")}
            onClick={onClose}
            className="text-neutralInversed-normal-default"
          >
            <Icon name="X01" size={20} />
          </button>
        </div>

        {/* 스크롤바(14px)는 오른쪽 여백 28px 안에 들어가고, 섹션 너비는 스크롤바 유무와 관계없이 Figma(364px)로 고정한다. */}
        <div className={cn("overflow-y-auto pl-7 pc-scrollbar", bodyClassName)}>
          <div className="flex w-[364px] flex-col gap-6">{children}</div>
        </div>

        <div className="flex gap-[15px] px-7 pb-6 pt-4">
          <button
            type="button"
            aria-label={t("reset")}
            onClick={onReset}
            className="size-12 shrink-0 rounded-[10px] border border-labelsVibrant-quaternary bg-white flex-center"
          >
            <Icon name="ArrowRotateRight" size={24} />
          </button>
          <Button
            size="big"
            onClick={onApply}
            className="flex-1 shadow-[0_0_1px_rgba(0,0,0,0.05),0_4px_4px_rgba(0,0,0,0.08)]"
          >
            {t("apply")}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default FilterModal;
