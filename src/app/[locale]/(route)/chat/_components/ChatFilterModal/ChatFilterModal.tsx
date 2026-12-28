"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FilterModal, FilterOptionGroup, FilterRegionSearch } from "@/components";
import {
  CHAT_FILTER_DEFAULTS,
  CHAT_FILTER_SORTS,
  CHAT_FILTER_TYPES,
} from "../../_constants/CHAT_CONST";
import type { ChatFilters } from "../../_types/ChatFilter";

interface ChatFilterModalProps {
  /** 모달을 열 때 보여 줄 값. 지금 적용된 필터입니다. */
  value: ChatFilters;
  /** 적용하기를 눌렀을 때 모달에서 고른 값을 넘깁니다. */
  onApply: (filters: ChatFilters) => void;
  /** 닫기 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
}

/**
 * 채팅 목록 필터 칩을 누르면 열리는 필터 모달입니다. Figma `FNC-036_채팅_필터_PC`를 따르며 지역, 정렬, 발견/분실을 고릅니다.
 *
 * @remarks
 * - 틀(헤더, 초기화·적용하기 버튼, 포털과 딤)은 공통 `FilterModal`이 그리고, 섹션 영역 높이는 Figma대로 418px입니다.
 * - 고른 값은 적용하기를 누르기 전까지 모달 안에서만 바뀝니다. 닫으면 버리고, 다시 열면 `value`부터 시작합니다.
 * - 초기화 버튼은 모달 안의 값만 기본값으로 되돌리고, 적용하기를 눌러야 반영됩니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isOpen && <ChatFilterModal value={filters} onApply={handleApply} onClose={() => setIsOpen(false)} />}
 * ```
 */
const ChatFilterModal = ({ value, onApply, onClose }: ChatFilterModalProps) => {
  const t = useTranslations("ChatFilterModal");
  const [filters, setFilters] = useState(value);

  const update = <K extends keyof ChatFilters>(key: K, next: ChatFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: next }));

  return (
    <FilterModal
      title={t("title")}
      bodyClassName="h-[418px]"
      onClose={onClose}
      onReset={() => setFilters(CHAT_FILTER_DEFAULTS)}
      onApply={() => onApply(filters)}
    >
      <FilterRegionSearch region={filters.region} onChange={(region) => update("region", region)} />
      <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
      <FilterOptionGroup
        title={t("field.sort")}
        options={CHAT_FILTER_SORTS.map((item) => ({ value: item, label: t(`sort.${item}`) }))}
        value={filters.sort}
        onChange={(sort) => update("sort", sort)}
        optionsClassName="w-[350px]"
      />
      <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
      <FilterOptionGroup
        title={t("field.type")}
        options={CHAT_FILTER_TYPES.map((item) => ({ value: item, label: t(`type.${item}`) }))}
        value={filters.type}
        onChange={(type) => update("type", type)}
      />
    </FilterModal>
  );
};

export default ChatFilterModal;
