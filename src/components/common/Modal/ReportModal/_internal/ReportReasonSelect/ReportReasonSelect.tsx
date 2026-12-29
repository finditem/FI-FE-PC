"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { usePopoverOutsideClose, usePopoverPosition } from "@/hooks";
import { cn } from "@/utils";
import Dropdown from "../../../../Dropdown/Dropdown";
import Radio from "../../../../Radio/Radio";
import RequiredText from "../../../../RequiredText/RequiredText";
import { REPORT_REASONS } from "../../REPORT_REASONS";
import type { ReportReason } from "../../REPORT_REASONS";

interface ReportReasonSelectProps {
  /** 고른 신고 사유. 고르지 않았으면 `null`입니다. */
  value: ReportReason | null;
  /** 사유를 고르면 호출합니다. 목록은 함께 닫힙니다. */
  onChange: (reason: ReportReason) => void;
}

/**
 * 신고 모달의 신고 사유 선택칸입니다. Figma `FNC-046_신고차단_신고 사유_PC`를 따릅니다.
 *
 * @remarks
 * - 공통 `Dropdown`을 누르면 바로 아래에 364px 사유 목록을 열고, 항목마다 공통 `Radio`를 둡니다. 고른 항목은 회색 바탕입니다.
 * - 목록은 시안처럼 모달 아래로 넘쳐 보여야 해서, 모달 카드(`overflow-hidden`)에 잘리지 않도록 `document.body`에 포털로 띄웁니다.
 * - 목록 밖을 누르면 닫히고, 사유를 고르면 닫힙니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReportReasonSelect value={reason} onChange={setReason} />
 * ```
 */
const ReportReasonSelect = ({ value, onChange }: ReportReasonSelectProps) => {
  const t = useTranslations("ReportModal");
  const tReason = useTranslations("ReportReasons");
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  usePopoverPosition(isOpen, anchorRef, listRef, 0);
  usePopoverOutsideClose(isOpen, anchorRef, listRef, () => setIsOpen(false));

  return (
    <div className="flex flex-col gap-1">
      <span className="text-body2-semibold text-layout-header-default">
        {t("reasonLabel")} <RequiredText className="text-body2-medium" />
      </span>
      <div ref={anchorRef}>
        <Dropdown
          placeholder={t("reasonPlaceholder")}
          value={value ? tReason(value) : undefined}
          isOpen={isOpen}
          aria-label={t("reasonLabel")}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen &&
        createPortal(
          <div
            ref={listRef}
            role="radiogroup"
            aria-label={t("reasonLabel")}
            className="fixed z-[60] flex flex-col gap-0.5 rounded-2xl bg-white px-5 py-6"
          >
            {REPORT_REASONS.map((reason) => (
              <Radio
                key={reason}
                name="reportReason"
                value={reason}
                label={tReason(reason)}
                checked={value === reason}
                onChange={() => {
                  onChange(reason);
                  setIsOpen(false);
                }}
                labelClassName={cn(
                  // 시안의 첫 사유가 칸에 꼭 맞아(261px) 오른쪽 여백을 왼쪽(18px)보다 줄여야 한 줄에 들어간다.
                  "h-[60px] w-full gap-3 rounded-[10px] pl-[18px] pr-3 text-body1-medium text-neutral-strong-default",
                  value === reason && "bg-fill-neutral-subtle-default"
                )}
              />
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

export default ReportReasonSelect;
