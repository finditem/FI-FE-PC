"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { ConfirmModal, ManualModal } from "@/components";
import { BASE_STYLES, VARIANT_STYLES } from "@/components/common/Buttons/Button/constantButton";
import { cn } from "@/utils";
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
 * - 이미지 없이 작성 완료를 누르면 바로 등록하지 않고 확인 모달(Figma `FNC-024_게시글_이미지첨부_확인모달_PC`)을 띄웁니다. "이미지 없이 등록"을 눌러야 등록하고, 아니요·배경 클릭·Esc는 모달만 닫습니다.
 * - 등록하면 매뉴얼 안내 모달(Figma `FNC-022_게시글_작성_메뉴얼_PC`)을 띄웁니다.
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

  const [isNoImageConfirmOpen, setIsNoImageConfirmOpen] = useState(false);
  const [isManualOpen, setIsManualOpen] = useState(false);

  const canSubmit = !!(category && title?.trim() && content?.trim() && date && address);

  // TODO(수현): 게시글 작성 API를 옮길 때 FI-FE `usePostWriteSubmit`처럼 주소의 게시글 종류와 폼 값을 보낸다.
  // 그때 FI-FE `usePostPosts`처럼 등록에 성공하면 상세 페이지로 옮기고, 매뉴얼 안내 모달도 상세 페이지에서 띄운다.
  const submitPost = (_values: PostWriteFormValues) => {
    setIsManualOpen(true);
  };

  const onSubmit = methods.handleSubmit((values) => {
    if (values.images.length === 0) {
      setIsNoImageConfirmOpen(true);
      return;
    }
    submitPost(values);
  });

  const closeNoImageConfirm = () => setIsNoImageConfirmOpen(false);

  const submitWithoutImage = () => {
    closeNoImageConfirm();
    submitPost(methods.getValues());
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} className="flex flex-col gap-10">
        <WriteImageSection />
        <WriteCategorySection />
        <WriteTitleSection />
        <WriteContentSection />
        <WriteDateSection />
        <WriteLocationSection />

        {/* Figma `Brand -Solid (PC)`는 공통 Button solid normal과 색, 테두리, 그림자가 같고 높이(54px)와 글자(18px)만 크다.
            공통 크기에 없는 값이라 높이와 글자만 적고, 나머지는 공통 Button 스타일 상수를 그대로 가져온다. */}
        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            BASE_STYLES,
            VARIANT_STYLES.solid.normal,
            "mt-10 h-[54px] w-full text-h3-semibold"
          )}
        >
          {t("submit")}
        </button>
      </form>

      <ConfirmModal
        title={<span className="whitespace-pre-line">{t("noImageConfirmTitle")}</span>}
        content={t("noImageConfirmContent")}
        isOpen={isNoImageConfirmOpen}
        onClose={closeNoImageConfirm}
        onCancel={closeNoImageConfirm}
        onConfirm={submitWithoutImage}
        cancelLabel={t("noImageConfirmCancel")}
        confirmLabel={t("noImageConfirmSubmit")}
      />

      <ManualModal isOpen={isManualOpen} onClose={() => setIsManualOpen(false)} />
    </FormProvider>
  );
};

export default WriteForm;
