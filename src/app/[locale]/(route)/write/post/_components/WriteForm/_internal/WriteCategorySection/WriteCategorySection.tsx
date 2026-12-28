import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import type { CategoryType } from "@/types/CategoryTypes";
import { cn } from "@/utils";
import {
  WRITE_CATEGORY_OPTIONS,
  WRITE_FIELD_BOX_STYLE,
  WRITE_PLACEHOLDER_TEXT_STYLE,
  WRITE_VALUE_TEXT_STYLE,
} from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import WriteField from "../WriteField/WriteField";

/**
 * 글쓰기 폼의 카테고리 선택칸입니다. Figma `Category Select`의 닫힌 상태와 펼친 상태(`State=Pressed`)를 따릅니다.
 *
 * @remarks
 * - 고른 카테고리가 있으면 이름을 검정 글자로, 없으면 안내 문구를 회색으로 보여 줍니다.
 * - 칸을 누르면 아래 10px 띄워 카테고리 목록을 열고, 항목을 고르면 `category`에 넣은 뒤 닫습니다.
 * - 목록 밖을 누르거나 Esc를 누르면 고르지 않고 닫습니다. Esc로 닫으면 선택칸에 포커스를 되돌립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteCategorySection />
 * ```
 */
const WriteCategorySection = () => {
  const t = useTranslations("WriteForm");
  const { control, setValue } = useFormContext<PostWriteFormValues>();
  const category = useWatch({ control, name: "category" });
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  usePopoverOutsideClose(isOpen, anchorRef, panelRef, () => setIsOpen(false));

  const selectCategory = (value: CategoryType) => {
    setValue("category", value, { shouldDirty: true });
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const closeOnEscape = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape" || !isOpen) return;
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <WriteField label={t("categoryLabel")} labelId="write-category-label">
      <div ref={anchorRef} className="relative" onKeyDown={closeOnEscape}>
        <button
          ref={triggerRef}
          type="button"
          aria-labelledby="write-category-label write-category-value"
          aria-required="true"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls="write-category-panel"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(WRITE_FIELD_BOX_STYLE, "justify-between text-h3-medium")}
        >
          <span
            id="write-category-value"
            className={category ? WRITE_VALUE_TEXT_STYLE : WRITE_PLACEHOLDER_TEXT_STYLE}
          >
            {category ? t(`category.${category}`) : t("categoryPlaceholder")}
          </span>
          <Icon name="ChevronDown" size={24} className="text-layout-body-default" />
        </button>

        {isOpen && (
          <div
            ref={panelRef}
            id="write-category-panel"
            className="absolute inset-x-0 top-[calc(100%+10px)] z-10 flex flex-col gap-8 rounded-[10px] p-7 shadow-[0_4px_12px_rgba(0,0,0,0.12)] bg-fill-neutral-normal-default"
          >
            <p
              id="write-category-panel-title"
              className="text-[20px] font-semibold leading-6 text-layout-header-default"
            >
              {t("categoryPanelTitle")}
            </p>
            <ul
              role="listbox"
              aria-labelledby="write-category-panel-title"
              className="flex flex-col gap-0.5"
            >
              {WRITE_CATEGORY_OPTIONS.map(({ value, icon, iconSize }) => (
                <li key={value} role="option" aria-selected={category === value}>
                  <button
                    type="button"
                    onClick={() => selectCategory(value)}
                    className="flex w-full items-center gap-5 rounded-[4px] px-5 py-[18px] text-h3-medium text-neutral-normal-default hover:bg-fill-neutral-strong-default focus-visible:bg-fill-neutral-strong-default"
                  >
                    <span className="size-[52px] shrink-0 rounded-[4px] border border-divider-default bg-fill-neutral-subtle-default flex-center">
                      <Icon name={icon} size={iconSize} className="text-glassGreen-500" />
                    </span>
                    {t(`category.${value}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </WriteField>
  );
};

export default WriteCategorySection;
