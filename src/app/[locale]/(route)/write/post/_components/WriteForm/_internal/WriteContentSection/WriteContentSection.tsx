import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { cn } from "@/utils";
import { WRITE_CONTENT_MAX_LENGTH } from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";
import WriteField from "../WriteField/WriteField";

/**
 * 글쓰기 폼의 내용 입력칸입니다. Figma `Post Description Input`을 따릅니다.
 *
 * @remarks
 * - 최대 500자까지 입력할 수 있습니다.
 * - 비어 있으면 안내 문구와 작성 가이드 두 줄을 입력칸 위에 겹쳐 보여 주고, 한 글자라도 입력하면 숨깁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteContentSection />
 * ```
 */
const WriteContentSection = () => {
  const t = useTranslations("WriteForm");
  const { control, register } = useFormContext<PostWriteFormValues>();
  const content = useWatch({ control, name: "content" });

  return (
    <WriteField label={t("contentLabel")} labelId="write-content-label" htmlFor="write-content">
      <div className="relative h-[250px] rounded-[10px] border border-labelsVibrant-quaternary bg-fill-neutral-normal-default">
        <textarea
          id="write-content"
          maxLength={WRITE_CONTENT_MAX_LENGTH}
          aria-required="true"
          aria-describedby="write-content-guide"
          {...register("content")}
          className="size-full resize-none rounded-[10px] bg-[transparent] px-6 py-5 text-h3-medium text-neutral-normal-enteredSelected caret-flatGray-600 outline-none"
        />
        {/* 입력하면 가려도 DOM에 남겨 둔다. `aria-describedby`는 숨긴 요소의 글자도 읽어 작성 가이드를 계속 안내한다. */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-6 top-5 flex-col gap-[15px] text-labelsVibrant-secondary",
            content ? "hidden" : "flex"
          )}
        >
          <p className="text-h3-medium">{t("contentPlaceholder")}</p>
          <p id="write-content-guide" className="whitespace-pre-line text-body1-regular">
            {t("contentGuide")}
          </p>
        </div>
      </div>
    </WriteField>
  );
};

export default WriteContentSection;
