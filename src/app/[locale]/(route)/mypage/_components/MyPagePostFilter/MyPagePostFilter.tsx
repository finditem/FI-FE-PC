"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import {
  MYPAGE_POST_FILTER_CHIPS,
  MYPAGE_POST_FILTER_DEFAULTS,
} from "../../_constants/MYPAGE_POST_FILTER";
import type { MyPagePostFilterKey, MyPagePostFilters } from "../../_types/MyPagePostFilter";
import PostFilterModal from "./_internal/PostFilterModal/PostFilterModal";

/**
 * 게시글 목록의 분류, 카테고리, 정렬, 찾음 여부 필터 칩입니다. 어느 칩을 눌러도 같은 필터 모달을 엽니다.
 *
 * @remarks
 * - 기본값과 다른 값을 적용하면 칩 글자가 고른 값으로 바뀌고 선택 모양이 됩니다. 기본값일 때의 글자는 시안을 따라 찾음 여부 칩만 항목 이름 대신 `찾아요`입니다.
 * - 칩을 감싸는 요소가 없으므로 가로로 늘어놓는 부모 안에 둡니다.
 *
 * @param value - 적용한 필터
 * @param onChange - 모달에서 적용하기를 눌렀을 때 고른 필터를 받습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <div className="flex gap-3">
 *   <MyPagePostFilter value={filters} onChange={setFilters} />
 * </div>
 * ```
 */
const MyPagePostFilter = ({
  value,
  onChange,
}: {
  value: MyPagePostFilters;
  onChange: (filters: MyPagePostFilters) => void;
}) => {
  const t = useTranslations("MyPagePostFilter");
  const [openKey, setOpenKey] = useState<MyPagePostFilterKey | null>(null);

  const close = () => setOpenKey(null);

  const handleApply = (filters: MyPagePostFilters) => {
    onChange(filters);
    close();
  };

  return (
    <>
      {MYPAGE_POST_FILTER_CHIPS.map((key) => {
        const isSelected = value[key] !== MYPAGE_POST_FILTER_DEFAULTS[key];
        const field = t(`field.${key}`);
        const label = isSelected ? t(`${key}.${value[key]}`) : t(`chip.${key}`);

        return (
          <Filter
            key={key}
            size="small"
            variant="filled"
            icon={{ name: "CaretDown" }}
            iconPosition="trailing"
            ariaLabel={label === field ? field : `${field} ${label}`}
            aria-haspopup="dialog"
            onSelected={isSelected}
            onClick={() => setOpenKey(key)}
            className="min-w-[84px]"
          >
            {label}
          </Filter>
        );
      })}

      {openKey && (
        <PostFilterModal value={value} focusKey={openKey} onApply={handleApply} onClose={close} />
      )}
    </>
  );
};

export default MyPagePostFilter;
