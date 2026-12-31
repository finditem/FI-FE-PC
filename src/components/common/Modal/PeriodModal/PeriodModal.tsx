"use client";

import { useId } from "react";
import ModalLayout from "../_internal/ModalLayout/ModalLayout";
import PeriodForm from "./_internal/PeriodForm/PeriodForm";
import type { Period } from "./PeriodModalTypes";

/**
 * 시작일과 종료일을 연·월·일 휠로 고르는 기간 설정 모달입니다. Figma `기간 설정`(22689:182094)과 FI-FE `DateRangeBottomSheet`를 따릅니다.
 *
 * @remarks
 * - 고른 값은 적용하기를 누르기 전까지 모달 안에서만 바뀝니다. 배경 클릭이나 ESC 키로 닫으면 버리고, 다시 열면 `period` 값에서 시작합니다.
 * - 종료일이 시작일보다 이르면 토스트로 알리고 닫지 않습니다.
 * - 2025년 1월 1일부터 오늘까지만 고를 수 있습니다. `period`가 이 범위를 벗어나거나 없는 날짜면 가장 가까운 날짜로, 형식이 다르면 오늘로 맞춰 엽니다.
 * - 창이 낮아 모달이 다 보이지 않으면 모달 안에서 스크롤합니다.
 * - FI-FE에 있는 초기화 버튼은 PC 시안에 없어 넣지 않았습니다.
 *
 * @author jikwon
 */

interface PeriodModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (ESC/백드롭 포함). 적용한 뒤에도 호출됩니다. */
  onClose: () => void;
  /** 이미 적용된 기간. 없으면 시작일과 종료일 모두 오늘에서 시작합니다. */
  period?: Period;
  /** 적용하기를 눌렀을 때 고른 기간을 넘깁니다. */
  onApply: (period: Period) => void;
}

/**
 * @example
 * ```tsx
 * <PeriodModal isOpen={isOpen} onClose={close} period={period} onApply={setPeriod} />
 * ```
 */
const PeriodModal = ({ isOpen, onClose, period, onApply }: PeriodModalProps) => {
  const titleId = useId();

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      labelledBy={titleId}
      roundedClassName="rounded-2xl"
      dimClassName="bg-[#333333]/[0.66]"
      className="max-h-[calc(100dvh-32px)] w-[390px]"
    >
      <div className="min-h-0 overflow-y-auto px-5 py-10">
        <PeriodForm
          titleId={titleId}
          period={period}
          onApply={(nextPeriod) => {
            onApply(nextPeriod);
            onClose();
          }}
        />
      </div>
    </ModalLayout>
  );
};

export default PeriodModal;
