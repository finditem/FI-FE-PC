"use client";

import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { WRITE_FORM_DEFAULT_VALUES } from "../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../_types/PostWriteFormValues";
import {
  WriteCategorySection,
  WriteContentSection,
  WriteDateSection,
  WriteImageSection,
  WriteLocationSection,
  WriteTitleSection,
} from "./_internal";

/**
 * 분실·발견 게시글 작성 폼입니다. Figma `FNC-022_게시글_작성_PC`의 이미지부터 작성 완료 버튼까지를 그립니다.
 *
 * @remarks
 * - 이미지 첨부, 카테고리, 제목, 내용, 날짜, 위치 순서로 입력칸을 두고 맨 아래에 작성 완료 버튼을 둡니다.
 * - 이미지를 뺀 다섯 항목이 모두 채워져야 작성 완료 버튼이 켜집니다. 제목과 내용은 공백만 있으면 비어 있는 것으로 봅니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteForm />
 * ```
 */
const WriteForm = () => {
  const t = useTranslations("WriteForm");
  const methods = useForm<PostWriteFormValues>({ defaultValues: WRITE_FORM_DEFAULT_VALUES });
  const { category, title, content, date, address } = useWatch({ control: methods.control });

  const canSubmit = !!(category && title?.trim() && content?.trim() && date && address);

  // TODO(수현): 게시글 작성 API를 옮길 때 FI-FE `usePostWriteSubmit`처럼 주소의 게시글 종류와 폼 값을 보내고, 이미지가 없으면 확인 창을 띄운다.
  const onSubmit = methods.handleSubmit(() => {});

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} className="flex flex-col gap-10">
        <WriteImageSection />
        <WriteCategorySection />
        <WriteTitleSection />
        <WriteContentSection />
        <WriteDateSection />
        <WriteLocationSection />

        {/* TODO(수현): 확인 필요 - Talk to Figma로 작성 완료 버튼의 그림자와 흰색 그라데이션 테두리 값을 읽을 수 없어 넣지 않았다. */}
        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-10 h-14 w-full rounded-[10px] text-h3-semibold text-brand-subtle-default transition-colors duration-150 bg-fill-brand-strong-default enabled:hover:bg-fill-brand-strong-hover enabled:active:bg-fill-brand-strong-pressed disabled:text-brand-subtle-disabled disabled:bg-fill-brand-strong-disabled"
        >
          {t("submit")}
        </button>
      </form>
    </FormProvider>
  );
};

export default WriteForm;
