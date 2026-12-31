"use client";

import { useState } from "react";
import { CheckBoxButton } from "@/components";

interface TermConsentProps {
  /** 체크박스와 라벨을 연결하는 id */
  id: string;
  /** 체크박스 옆에 보여 줄 약관 이름 */
  label: string;
}

/**
 * 선택 약관 본문 위에 두는 동의 체크박스와 구분선입니다.
 *
 * @remarks
 * - 동의 여부를 읽고 저장하는 API가 아직 없어, 누르면 화면에서만 바뀌고 새로고침하면 동의하지 않은 상태로 돌아갑니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <TermConsent id="marketingConsent" label={t("consent.marketing")} />
 * ```
 */
const TermConsent = ({ id, label }: TermConsentProps) => {
  // TODO(지권): 알림 설정 API(FI-FE `useGetNotificationSetting`, `usePutNotificationSetting`)를 옮길 때 저장된 동의 여부로 바꾼다.
  const [isAgreed, setIsAgreed] = useState(false);

  return (
    <div className="mb-5">
      <CheckBoxButton
        id={id}
        label={label}
        checked={isAgreed}
        onChange={(e) => setIsAgreed(e.target.checked)}
      />
      <hr className="mt-5 h-px border-0 bg-flatGray-50" />
    </div>
  );
};

export default TermConsent;
