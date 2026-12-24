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
 * 글쓰기 폼의 카테고리 선택칸입니다. Figma `Category Select`의 닫힌 상태를 따릅니다.
 *
 * @remarks
 * - 고른 카테고리가 있으면 이름을 검정 글자로, 없으면 안내 문구를 회색으로 보여 줍니다.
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
  const { control } = useFormContext<PostWriteFormValues>();
  const category = useWatch({ control, name: "category" });

  return (
    <WriteField label={t("categoryLabel")} labelId="write-category-label">
      {/* TODO(수현): 카테고리 펼침 목록(Figma `State=Pressed`)을 퍼블리싱할 때 누르면 목록을 열고 고른 값을 `category`에 넣는다. */}
      <button
        type="button"
        aria-labelledby="write-category-label write-category-value"
        aria-required="true"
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
    </WriteField>
  );
};

export default WriteCategorySection;
