"use client";

import { Fragment, useState } from "react";
import { useTranslations } from "next-intl";
import { FilterModal, FilterOptionGroup, FilterRegionSearch } from "@/components";
import {
  MYPAGE_POST_FILTER_DEFAULTS,
  MYPAGE_POST_FILTER_OPTIONS,
  MYPAGE_POST_FILTER_SECTIONS,
} from "../../../../_constants/MYPAGE_POST_FILTER";
import type { MyPagePostFilterKey, MyPagePostFilters } from "../../../../_types/MyPagePostFilter";

interface PostFilterModalProps {
  /** 모달을 열 때 보여 줄 값. 지금 적용된 필터입니다. */
  value: MyPagePostFilters;
  /** 누른 칩의 항목. 섹션이 스크롤 아래에 있으면 보이는 위치까지 내립니다. */
  focusKey: MyPagePostFilterKey;
  /** 적용하기를 눌렀을 때 모달에서 고른 값을 넘깁니다. */
  onApply: (filters: MyPagePostFilters) => void;
  /** 닫기 버튼, 배경 클릭, Esc 키로 닫을 때 호출합니다. */
  onClose: () => void;
}

const scrollToSection = (section: HTMLDivElement | null) => {
  section?.scrollIntoView({ block: "nearest" });
};

/**
 * 게시글 필터 칩을 누르면 열리는 필터 모달입니다. 지역, 분류, 카테고리, 찾음 여부, 정렬을 고릅니다.
 *
 * @remarks
 * - 고른 값은 적용하기를 누르기 전까지 모달 안에서만 바뀝니다. 닫으면 버리고, 다시 열면 `value`부터 시작합니다.
 * - 초기화 버튼은 모달 안의 값만 기본값으로 되돌리고, 적용하기를 눌러야 반영됩니다.
 * - 분류 섹션은 PC 필터 모달 시안에 없습니다. 분류 칩으로 값을 고를 수 있게 FI-FE 필터의 순서대로 지역 아래에 넣었습니다.
 * - 열릴 때만 그리도록 부모에서 조건부로 렌더링합니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * {openKey && <PostFilterModal value={filters} focusKey={openKey} onApply={handleApply} onClose={close} />}
 * ```
 */
const PostFilterModal = ({ value, focusKey, onApply, onClose }: PostFilterModalProps) => {
  const t = useTranslations("MyPagePostFilter");
  const [filters, setFilters] = useState(value);

  return (
    <FilterModal
      title={t("title")}
      bodyClassName="h-[511px]"
      onClose={onClose}
      onReset={() => setFilters(MYPAGE_POST_FILTER_DEFAULTS)}
      onApply={() => onApply(filters)}
    >
      <FilterRegionSearch
        region={filters.region}
        onChange={(region) => setFilters((prev) => ({ ...prev, region }))}
      />
      {MYPAGE_POST_FILTER_SECTIONS.map(({ key, ...section }) => (
        <Fragment key={key}>
          <hr className="h-px shrink-0 border-0 bg-fill-neutralInversed-moderate-default" />
          <div ref={key === focusKey ? scrollToSection : undefined}>
            <FilterOptionGroup<string>
              title={t(`field.${key}`)}
              options={MYPAGE_POST_FILTER_OPTIONS[key].map((option) => ({
                value: option,
                label: t(`${key}.${option}`),
              }))}
              value={filters[key]}
              onChange={(next) => setFilters((prev) => ({ ...prev, [key]: next }))}
              {...section}
            />
          </div>
        </Fragment>
      ))}
    </FilterModal>
  );
};

export default PostFilterModal;
