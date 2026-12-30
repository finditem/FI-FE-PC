"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter, PeriodModal } from "@/components";
import type { Period } from "@/components";

/**
 * 마이페이지 목록의 기간 필터 칩입니다. 누르면 기간 설정 모달을 엽니다.
 *
 * @remarks
 * - 기간을 적용하면 칩 글자가 `2025.01.01 ~ 2025.01.31`처럼 바뀌고 선택 모양이 됩니다.
 * - 시안의 기간 설정 모달에는 초기화 버튼이 없어, 한 번 적용한 기간은 다른 기간으로만 바꿀 수 있습니다.
 *
 * @param period - 적용한 기간. 없으면 기간 필터가 걸리지 않은 상태입니다.
 * @param onChange - 모달에서 적용하기를 눌렀을 때 고른 기간을 받습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPagePeriodFilter period={period} onChange={setPeriod} />
 * ```
 */
const MyPagePeriodFilter = ({
  period,
  onChange,
}: {
  period?: Period;
  onChange: (period: Period) => void;
}) => {
  const t = useTranslations("MyPagePeriodFilter");
  const [isOpen, setIsOpen] = useState(false);

  const range = period && `${period.startDate} ~ ${period.endDate}`.replaceAll("-", ".");

  return (
    <>
      <Filter
        size="small"
        variant="filled"
        icon={{ name: "Calendar" }}
        rotateIconOnSelected={false}
        ariaLabel={range ? `${t("label")} ${range}` : t("label")}
        aria-haspopup="dialog"
        onSelected={!!period}
        onClick={() => setIsOpen(true)}
        className="min-w-[76px]"
      >
        {range ?? t("label")}
      </Filter>

      <PeriodModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        period={period}
        onApply={onChange}
      />
    </>
  );
};

export default MyPagePeriodFilter;
