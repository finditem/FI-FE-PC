"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter, FilterModal, FilterOptionGroup } from "@/components";
import { ACTIVITY_TYPE_FILTERS } from "../../../../_constants/ACTIVITY_CONST";
import type { ActivityTypeFilterValue } from "../../../../_types/MyPageActivity";

/**
 * 활동 유형 필터 칩입니다. 누르면 유형을 고르는 필터 모달을 엽니다.
 *
 * @remarks
 * - 고른 유형은 적용하기를 눌러야 반영되고, 닫으면 버립니다. 초기화 버튼은 모달 안의 값만 전체로 되돌립니다.
 * - 전체가 아닌 유형을 적용하면 칩 글자가 그 유형으로 바뀌고 선택 모양이 됩니다.
 *
 * @param value - 적용한 유형
 * @param onChange - 모달에서 적용하기를 눌렀을 때 고른 유형을 받습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ActivityTypeFilter value={type} onChange={setType} />
 * ```
 */
const ActivityTypeFilter = ({
  value,
  onChange,
}: {
  value: ActivityTypeFilterValue;
  onChange: (type: ActivityTypeFilterValue) => void;
}) => {
  const t = useTranslations("MyPageActivityList");
  /** 모달에서 고르는 중인 유형. 모달이 닫혀 있으면 `null`입니다. */
  const [draft, setDraft] = useState<ActivityTypeFilterValue | null>(null);

  const isSelected = value !== "ALL";
  const close = () => setDraft(null);

  return (
    <>
      <Filter
        size="small"
        variant="filled"
        icon={{ name: "CaretDown" }}
        iconPosition="trailing"
        ariaLabel={isSelected ? `${t("typeLabel")} ${t(`type.${value}`)}` : t("typeLabel")}
        aria-haspopup="dialog"
        onSelected={isSelected}
        onClick={() => setDraft(value)}
        className="min-w-[84px]"
      >
        {isSelected ? t(`type.${value}`) : t("typeLabel")}
      </Filter>

      {draft && (
        <FilterModal
          title={t("filterTitle")}
          bodyClassName="pb-8"
          onClose={close}
          onReset={() => setDraft("ALL")}
          onApply={() => {
            onChange(draft);
            close();
          }}
        >
          <FilterOptionGroup
            title={t("typeLabel")}
            options={ACTIVITY_TYPE_FILTERS.map((type) => ({
              value: type,
              label: t(`type.${type}`),
            }))}
            value={draft}
            onChange={setDraft}
            optionsClassName="w-[350px]"
          />
        </FilterModal>
      )}
    </>
  );
};

export default ActivityTypeFilter;
