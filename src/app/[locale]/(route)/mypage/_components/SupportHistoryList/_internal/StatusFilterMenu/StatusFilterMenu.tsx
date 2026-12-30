"use client";

import { useTranslations } from "next-intl";
import { FilterMenu } from "@/components";
import type { SupportStatusOption } from "../../../../_types/SupportHistoryTypes";

interface StatusFilterMenuProps {
  /** 고를 수 있는 처리 상태. 맨 위의 "전체"는 이 컴포넌트가 붙입니다. */
  options: SupportStatusOption[];
  /** 고른 처리 상태. 전체를 보고 있으면 `null`입니다. */
  value: string | null;
  /** 상태를 골랐을 때 그 값을 넘깁니다. 전체를 고르면 `null`입니다. */
  onChange: (value: string | null) => void;
}

/**
 * 처리 상태를 고르는 필터 칩과 펼침 메뉴입니다. Figma 상태 드롭다운 시안(22758:234735)을 따릅니다.
 *
 * @remarks
 * - 칩은 메뉴가 열려 있는 동안 짙은 회색이 되고 화살표가 뒤집힙니다. 상태를 고르면 칩의 문구가 그 상태로 바뀝니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <StatusFilterMenu options={statusOptions} value={status} onChange={setStatus} />
 * ```
 */
const StatusFilterMenu = ({ options, value, onChange }: StatusFilterMenuProps) => {
  const t = useTranslations("MyPageSupportHistoryList");
  const selectedLabel = options.find((option) => option.value === value)?.label;

  return (
    <FilterMenu
      ariaLabel={selectedLabel ? t("selectedStatusLabel", { status: selectedLabel }) : t("status")}
      options={[{ value: null, label: t("allStatus") }, ...options]}
      onChange={onChange}
      className="min-w-[84px]"
      optionTextColor="text-neutral-normal-default"
    >
      {selectedLabel ?? t("status")}
    </FilterMenu>
  );
};

export default StatusFilterMenu;
