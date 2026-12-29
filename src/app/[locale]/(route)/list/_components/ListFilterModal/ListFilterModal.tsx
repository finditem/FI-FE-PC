"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FilterModal, FilterOptionGroup, FilterRegionSearch } from "@/components";
import {
  LIST_FILTER_CATEGORIES,
  LIST_FILTER_DEFAULTS,
  LIST_FILTER_FIND_STATUSES,
  LIST_FILTER_SORTS,
} from "../../_constants/LIST_CONST";
import type { ListFilters } from "../../_types/ListFilter";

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
 * - 틀(헤더, 초기화·적용하기 버튼, 포털과 딤)은 공통 `FilterModal`이 그리고, 이 컴포넌트는 섹션과 값만 다룹니다.
 * - 고른 값은 적용하기를 누르기 전까지 모달 안에서만 바뀝니다. 닫으면 버리고, 다시 열면 `value`부터 시작합니다.
 * - 초기화 버튼은 모달 안의 값만 기본값으로 되돌리고, 적용하기를 눌러야 반영됩니다.
 * - 섹션 영역은 높이 511px 안에서 스크롤됩니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다.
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
  const [filters, setFilters] = useState(value);

  const update = <K extends keyof ListFilters>(key: K, next: ListFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: next }));

  return (
    <FilterModal
      title={t("title")}
      bodyClassName="h-[511px]"
      onClose={onClose}
      onReset={() => setFilters(LIST_FILTER_DEFAULTS)}
      onApply={() => onApply(filters)}
    >
      <FilterRegionSearch region={filters.region} onChange={(region) => update("region", region)} />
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
    </FilterModal>
  );
};

export default ListFilterModal;
