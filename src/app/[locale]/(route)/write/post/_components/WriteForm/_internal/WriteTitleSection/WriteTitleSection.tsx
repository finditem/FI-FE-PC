import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { WRITE_FIELD_BOX_STYLE, WRITE_TITLE_MAX_LENGTH } from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import WriteField from "../WriteField/WriteField";

/**
 * 글쓰기 폼의 제목 입력칸입니다. Figma `Post Title Input`을 따릅니다.
 *
 * @remarks
 * - 최대 50자까지 입력할 수 있습니다.
 * - 입력 중(포커스가 있고 글자가 있을 때)에만 오른쪽에 지우기 버튼이 보이고, 누르면 제목을 비운 뒤 입력칸에 다시 포커스를 둡니다.
 *   Figma `Focused (Typing)`에는 지우기 버튼이 있고, 입력을 마친 `Pressed`에는 없습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteTitleSection />
 * ```
 */
const WriteTitleSection = () => {
  const t = useTranslations("WriteForm");
  const { control, register, setValue, setFocus } = useFormContext<PostWriteFormValues>();
  const title = useWatch({ control, name: "title" });

  const clearTitle = () => {
    setValue("title", "", { shouldDirty: true });
    setFocus("title");
  };

  return (
    <WriteField label={t("titleLabel")} labelId="write-title-label" htmlFor="write-title">
      <div className={cn(WRITE_FIELD_BOX_STYLE, "group")}>
        <input
          id="write-title"
          type="text"
          maxLength={WRITE_TITLE_MAX_LENGTH}
          aria-required="true"
          placeholder={t("titlePlaceholder")}
          {...register("title")}
          className={cn(
            "h-full min-w-0 flex-1 bg-[transparent] text-h3-medium outline-none",
            "text-neutral-normal-enteredSelected caret-flatGray-600 placeholder:text-labelsVibrant-secondary"
          )}
        />
        {title && (
          <button
            type="button"
            aria-label={t("titleClear")}
            // 누르는 순간 입력칸 포커스가 빠지면 버튼이 숨어 클릭이 사라지므로 포커스를 입력칸에 붙잡아 둔다.
            onMouseDown={(event) => event.preventDefault()}
            onClick={clearTitle}
            className="hidden size-6 shrink-0 items-center justify-center group-focus-within:flex"
          >
            <Icon name="XCircleFilled" size={20} />
          </button>
        )}
      </div>
    </WriteField>
  );
};

export default WriteTitleSection;
