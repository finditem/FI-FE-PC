import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { cn } from "@/utils";
import {
  WRITE_FIELD_BOX_STYLE,
  WRITE_PLACEHOLDER_TEXT_STYLE,
  WRITE_VALUE_TEXT_STYLE,
} from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import WriteField from "../WriteField/WriteField";
import LocationSearchPanel from "./_internal/LocationSearchPanel/LocationSearchPanel";

/**
 * 글쓰기 폼의 위치 등록칸입니다. Figma `글쓰기_위치 등록`을 따릅니다.
 *
 * @remarks
 * - 등록한 주소가 있으면 검정 글자로, 없으면 안내 문구를 회색으로 보여 줍니다. 앞에는 초록 위치 아이콘이 붙습니다.
 * - 칸을 누르면 아래 10px 띄워 위치 등록 창을 열고, 검색 결과를 고르면 `address`에 넣은 뒤 닫습니다. 창은 떠 있지 않고 자리를 차지하므로 작성 완료 버튼을 아래로 밀어냅니다.
 * - 닫기 버튼, 창 밖 클릭, Esc로 고르지 않고 닫습니다. 닫기 버튼과 Esc로 닫으면 등록칸에 포커스를 되돌립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteLocationSection />
 * ```
 */
const WriteLocationSection = () => {
  const t = useTranslations("WriteForm");
  const { control, setValue } = useFormContext<PostWriteFormValues>();
  const address = useWatch({ control, name: "address" });
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  usePopoverOutsideClose(isOpen, anchorRef, panelRef, () => setIsOpen(false));

  const closePanel = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const selectAddress = (value: string) => {
    setValue("address", value, { shouldDirty: true });
    closePanel();
  };

  const closeOnEscape = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape" || !isOpen) return;
    closePanel();
  };

  return (
    <WriteField label={t("locationLabel")} labelId="write-location-label">
      <div ref={anchorRef} className="relative" onKeyDown={closeOnEscape}>
        <button
          ref={triggerRef}
          type="button"
          aria-labelledby="write-location-label write-location-value"
          aria-required="true"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="write-location-panel"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(WRITE_FIELD_BOX_STYLE, "justify-between text-h3-medium")}
        >
          <span className="flex min-w-0 items-center gap-[5px]">
            <Icon name="Location" size={16} className="shrink-0 text-brand-normal-default" />
            <span
              id="write-location-value"
              className={cn(
                "truncate",
                address ? WRITE_VALUE_TEXT_STYLE : WRITE_PLACEHOLDER_TEXT_STYLE
              )}
            >
              {address || t("locationPlaceholder")}
            </span>
          </span>
          <Icon name="ChevronRight" size={24} className="shrink-0 text-labelsVibrant-secondary" />
        </button>

        {isOpen && (
          <LocationSearchPanel panelRef={panelRef} onSelect={selectAddress} onClose={closePanel} />
        )}
      </div>
    </WriteField>
  );
};

export default WriteLocationSection;
