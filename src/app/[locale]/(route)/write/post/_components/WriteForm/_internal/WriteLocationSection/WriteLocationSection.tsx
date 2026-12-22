import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { cn } from "@/utils";
import {
  WRITE_FIELD_BOX_STYLE,
  WRITE_PLACEHOLDER_TEXT_STYLE,
  WRITE_VALUE_TEXT_STYLE,
} from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import WriteField from "../WriteField/WriteField";

/**
 * 글쓰기 폼의 위치 등록칸입니다. Figma `글쓰기_위치 등록`을 따릅니다.
 *
 * @remarks
 * - 등록한 주소가 있으면 검정 글자로, 없으면 안내 문구를 회색으로 보여 줍니다. 앞에는 초록 위치 아이콘이 붙습니다.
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
  const { control } = useFormContext<PostWriteFormValues>();
  const address = useWatch({ control, name: "address" });

  return (
    <WriteField label={t("locationLabel")} labelId="write-location-label">
      {/* TODO(수현): 위치 등록 창을 퍼블리싱할 때 누르면 창을 열고 고른 주소를 `address`에 넣는다. */}
      <button
        type="button"
        aria-labelledby="write-location-label write-location-value"
        aria-required="true"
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
    </WriteField>
  );
};

export default WriteLocationSection;
