"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ARTICLE_HEADING_PATTERN, TERM_CONTENTS } from "../../_constants/TERM_CONTENTS";
import { SIGN_UP_SUBMIT_BUTTON_STYLE } from "../../_constants/SIGN_UP_BUTTON_STYLE";
import { Button, Icon } from "@/components";
import { cn } from "@/utils";

interface TermsModalProps {
  /** 보여 줄 약관 이름(`TERM_CONTENTS`의 키). 없는 이름이면 아무것도 그리지 않습니다. */
  termName: string;
  /** 동의 버튼을 눌렀을 때 실행할 함수 */
  onAgree: () => void;
  /** 닫기 버튼, 바깥 영역, Esc 키로 닫을 때 실행할 함수 */
  onClose: () => void;
}

// 약관 본문 스크롤바를 Figma처럼 왼쪽 구분선이 있는 14px 트랙과 9px 회색 막대로 그린다.
const SCROLLBAR_STYLE = cn(
  "[&::-webkit-scrollbar]:w-[14px]",
  "[&::-webkit-scrollbar-track]:border-l [&::-webkit-scrollbar-track]:border-labelsVibrant-quaternary",
  "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-labelsVibrant-quaternary [&::-webkit-scrollbar-thumb]:bg-clip-padding",
  "[&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-[rgba(0,0,0,0)] [&::-webkit-scrollbar-thumb]:border-l-[2px] [&::-webkit-scrollbar-thumb]:border-r-[3px]"
);

/**
 * 회원가입 약관 동의 화면에서 약관 전문을 보여 주는 모달입니다.
 *
 * @remarks
 * - 모바일(FI-FE)은 약관 상세를 별도 화면으로 보여 주지만, PC 디자인은 약관 동의 화면 위에 모달로 띄웁니다.
 * - 열려 있는 동안 페이지 스크롤을 막고, 처음 열릴 때 모달로 포커스를 옮깁니다.
 * - 본문 중 조항 제목 줄(`제N조(...)`)만 굵게 표시합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <TermsModal termName="privacyPolicyAgreed" onAgree={handleAgree} onClose={handleClose} />
 * ```
 */
const TermsModal = ({ termName, onAgree, onClose }: TermsModalProps) => {
  const t = useTranslations("TermsModal");
  const dialogRef = useRef<HTMLDivElement>(null);
  const term = TERM_CONTENTS[termName];

  // 모달이 열릴 때만 스크롤을 막고 포커스를 옮긴다. onClose가 바뀔 때마다 포커스가 다시 옮겨지지 않도록 효과를 나눈다.
  useEffect(() => {
    if (!term) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [term]);

  useEffect(() => {
    if (!term) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [term, onClose]);

  if (!term) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dimTransparent p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal={true}
        aria-labelledby="terms-modal-title"
        tabIndex={-1}
        className="flex max-h-full w-full max-w-[641px] flex-col overflow-hidden rounded-2xl bg-white outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-8 pl-12 pt-10">
          <header className="flex h-9 items-center justify-between pr-10">
            <h2 id="terms-modal-title" className="text-title3-bold text-labelsVibrant-primary">
              {t(`title.${termName}`)}
            </h2>
            <button type="button" aria-label={t("close")} onClick={onClose}>
              <Icon name="X01" size={24} className="text-neutral-normal-default" />
            </button>
          </header>

          <div
            className={cn(
              "max-h-[624px] min-h-0 flex-1 overflow-y-auto pb-6 pr-12 text-body2-regular text-layout-body-default",
              SCROLLBAR_STYLE
            )}
          >
            {term.content.split("\n").map((line, index) => (
              <p
                key={index}
                className={cn(
                  "min-h-[1.4em] whitespace-pre-wrap",
                  ARTICLE_HEADING_PATTERN.test(line) &&
                    "text-body2-semibold text-layout-header-default"
                )}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="border-t border-labelsVibrant-quaternary px-10 pb-10 pt-4">
          <Button ignoreBase className={SIGN_UP_SUBMIT_BUTTON_STYLE} onClick={onAgree}>
            {t("agree")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
