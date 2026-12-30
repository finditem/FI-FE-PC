"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components";
import InquiryModal from "../InquiryModal/InquiryModal";

/**
 * 자주 묻는 질문 목록 아래의 1:1 문의하기 버튼입니다. 누르면 문의 작성 모달을 엽니다.
 *
 * @remarks
 * - 시안의 버튼은 반투명 초록(#1eb87b, 70%)이라 공통 `Button`의 solid(#00b76e)와 바탕색만 다릅니다. `cn`이 겹치는 클래스를 정리하지 않아 `ignoreBase`로 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryButton />
 * ```
 */
const InquiryButton = () => {
  const t = useTranslations("InquiryModal");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        ignoreBase
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="gradient-stroke h-12 shrink-0 rounded-[10px] px-5 text-body1-semibold text-brand-subtle-default shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)] transition-colors duration-150 bg-fill-brand-normal-default flex-center hover:bg-fill-brand-normal-hover active:bg-fill-brand-normal-pressed"
      >
        {t("openButton")}
      </Button>
      {isOpen && <InquiryModal onClose={() => setIsOpen(false)} />}
    </>
  );
};

export default InquiryButton;
