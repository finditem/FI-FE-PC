"use client";

import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Button, Icon } from "@/components";
import { useModalBackdrop, useModalLockAndEsc } from "@/hooks";
import {
  LIST_FILTER_CATEGORIES,
  LIST_FILTER_DEFAULTS,
  LIST_FILTER_FIND_STATUSES,
  LIST_FILTER_SORTS,
} from "../../_constants/LIST_CONST";
import type { ListFilters } from "../../_types/ListFilter";
import { FilterOptionGroup, FilterRegionSearch } from "./_internal";

interface ListFilterModalProps {
  /** 모달을 열 때 보여 줄 값. 지금 적용된 필터입니다. */
  value: ListFilters;
  /** 적용하기를 눌렀을 때 모달에서 고른 값을 넘깁니다. */
  onApply: (filters: ListFilters) => void;
  /** 닫기 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
}

/**
 * 게시글 목록 필터 버튼을 누르면 열리는 필터 모달입니다. 지역, 카테고리, 찾음 여부, 정렬을 고릅니다.
 *
 * @remarks
 * - `document.body`에 포털로 그려 헤더까지 어둡게 덮고, 카드(420×672px)를 화면 가운데에 띄웁니다.
 * - 열려 있는 동안 페이지 스크롤을 막고, 닫기 버튼·배경 클릭·Esc 키로 닫습니다.
 * - 고른 값은 적용하기를 누르기 전까지 모달 안에서만 바뀝니다. 닫으면 버리고, 다시 열면 `value`부터 시작합니다.
 * - 초기화 버튼은 모달 안의 값만 기본값으로 되돌리고, 적용하기를 눌러야 반영됩니다.
 * - 섹션 영역은 높이 511px 안에서 스크롤되고, 스크롤바는 `pc-scrollbar`로 그립니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다. 사용자 동작 뒤에만 열리므로 서버 렌더링 중에 포털을 만들지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isOpen && <ListFilterModal value={filters} onApply={handleApply} onClose={() => setIsOpen(false)} />}
 * ```
 */
const ListFilterModal = ({ value, onApply, onClose }: ListFilterModalProps) => {
  const t = useTranslations("ListFilterModal");
  const titleId = useId();
  const [filters, setFilters] = useState(value);
  const onBackdropMouseDown = useModalBackdrop({ onClose });

  useModalLockAndEsc({ isOpen: true, onClose });

  const update = <K extends keyof ListFilters>(key: K, next: ListFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: next }));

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
            {t("title")}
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
        <div className="h-[511px] overflow-y-auto pl-7 pc-scrollbar">
          <div className="flex w-[364px] flex-col gap-6">
            <FilterRegionSearch
              region={filters.region}
              onChange={(region) => update("region", region)}
            />
            <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
            <FilterOptionGroup
              title={t("field.category")}
              options={LIST_FILTER_CATEGORIES.map((item) => ({
                value: item,
                label: t(`category.${item}`),
              }))}
              value={filters.category}
              onChange={(category) => update("category", category)}
              optionsClassName="w-[350px]"
            />
            <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
            <FilterOptionGroup
              title={t("field.findStatus")}
              options={LIST_FILTER_FIND_STATUSES.map((item) => ({
                value: item,
                label: t(`findStatus.${item}`),
              }))}
              value={filters.findStatus}
              onChange={(findStatus) => update("findStatus", findStatus)}
            />
            <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
            <FilterOptionGroup
              title={t("field.sort")}
              options={LIST_FILTER_SORTS.map((item) => ({ value: item, label: t(`sort.${item}`) }))}
              value={filters.sort}
              onChange={(sort) => update("sort", sort)}
            />
          </div>
        </div>

        <div className="flex gap-[15px] px-7 pb-6 pt-4">
          <button
            type="button"
            aria-label={t("reset")}
            onClick={() => setFilters(LIST_FILTER_DEFAULTS)}
            className="size-12 shrink-0 rounded-[10px] border border-labelsVibrant-quaternary bg-white flex-center"
          >
            <Icon name="ArrowRotateRight" size={24} />
          </button>
          <Button
            size="big"
            onClick={() => onApply(filters)}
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

export default ListFilterModal;
