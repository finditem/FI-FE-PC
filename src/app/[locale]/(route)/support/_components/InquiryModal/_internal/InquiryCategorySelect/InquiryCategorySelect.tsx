"use client";
"use no memo";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { useController } from "react-hook-form";
import { Dropdown, Radio, RequiredText } from "@/components";
import { usePopoverOutsideClose, usePopoverPosition } from "@/hooks";
import { cn } from "@/utils";
import { INQUIRY_CATEGORIES } from "../../../../_constants/INQUIRY_CONST";
import type { InquiryCategory } from "../../../../_constants/INQUIRY_CONST";
import type { InquiryFormValues } from "../../../../_types/InquiryFormValues";

/**
 * 1:1 문의 모달의 카테고리 선택칸입니다. Figma `신고 사유 선택`(22796:239761)을 따릅니다.
 *
 * @remarks
 * - 신고 모달의 사유 선택칸처럼, 모달 카드에 잘리지 않도록 목록을 `document.body`에 포털로 띄웁니다.
 * - 목록을 열면 초점이 고른 항목(없으면 첫 항목)으로 옮겨 갑니다. 방향키로 고르고 Enter나 Space로 확정하며, 닫으면 초점이 선택칸으로 돌아갑니다.
 * - 목록이 열려 있을 때 Esc는 목록만 닫습니다. 모달까지 닫혀 작성하던 내용이 사라지지 않게 하기 위해서입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryCategorySelect />
 * ```
 */
const InquiryCategorySelect = () => {
  const t = useTranslations("InquiryModal");
  const { field } = useController<InquiryFormValues, "category">({
    name: "category",
    rules: { required: true },
  });
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isArrowKeyRef = useRef(false);

  usePopoverPosition(isOpen, anchorRef, listRef, 0);
  usePopoverOutsideClose(isOpen, anchorRef, listRef, () => setIsOpen(false));

  const closeAndFocusField = () => {
    setIsOpen(false);
    anchorRef.current?.querySelector("button")?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const radios = listRef.current?.querySelectorAll<HTMLInputElement>("input");
    const checked = Array.from(radios ?? []).find((radio) => radio.checked);
    (checked ?? radios?.[0])?.focus();

    // 모달은 window에서 Esc를 들으므로, 그보다 먼저 받는 document에서 막아 목록만 닫는다.
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setIsOpen(false);
      anchorRef.current?.querySelector("button")?.focus();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    isArrowKeyRef.current = event.key.startsWith("Arrow");

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      field.onChange((event.target as HTMLInputElement).value);
      closeAndFocusField();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      closeAndFocusField();
    }
  };

  const handleSelect = (category: InquiryCategory) => {
    field.onChange(category);
    if (!isArrowKeyRef.current) closeAndFocusField();
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="text-body2-semibold text-layout-header-default">
        {t("categoryLabel")}{" "}
        <RequiredText className="text-body2-medium text-brand-strong-default" />
      </span>
      <div ref={anchorRef}>
        <Dropdown
          placeholder={t("categoryPlaceholder")}
          value={field.value ? t(`category.${field.value}`) : undefined}
          isOpen={isOpen}
          aria-label={
            field.value
              ? `${t("categoryLabel")}, ${t(`category.${field.value}`)}`
              : t("categoryLabel")
          }
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen &&
        createPortal(
          <div
            ref={listRef}
            role="radiogroup"
            aria-label={t("categoryLabel")}
            onKeyDown={handleKeyDown}
            onPointerDown={() => {
              isArrowKeyRef.current = false;
            }}
            className="fixed z-[60] flex flex-col gap-0.5 rounded-2xl bg-white px-5 py-6 shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
          >
            {INQUIRY_CATEGORIES.map((category) => (
              <Radio
                key={category}
                name="inquiryCategory"
                value={category}
                label={t(`category.${category}`)}
                checked={field.value === category}
                onChange={() => handleSelect(category)}
                labelClassName={cn(
                  "h-[60px] w-full gap-3 rounded-[10px] px-[18px] text-body1-medium text-neutral-strong-default",
                  field.value === category && "bg-fill-neutral-subtle-default"
                )}
              />
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

export default InquiryCategorySelect;
