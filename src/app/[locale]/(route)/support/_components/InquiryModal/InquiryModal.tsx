"use client";
"use no memo";

import { useId } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { Button, Icon, InputField, ModalLayout, RequiredText } from "@/components";
import { useToast } from "@/context/ToastContext";
import {
  INQUIRY_CONTENT_MAX_LENGTH,
  INQUIRY_TITLE_MAX_LENGTH,
} from "../../_constants/INQUIRY_CONST";
import type { InquiryFormValues } from "../../_types/InquiryFormValues";
import InquiryCategorySelect from "./_internal/InquiryCategorySelect/InquiryCategorySelect";
import InquiryEmailField from "./_internal/InquiryEmailField/InquiryEmailField";
import InquiryImageField from "./_internal/InquiryImageField/InquiryImageField";
import InquiryTextField from "./_internal/InquiryTextField/InquiryTextField";

// TODO(지권): 문의 등록 API(`usePostInquiry`)를 옮길 때 실제 요청으로 바꾸고, FI-FE처럼 등록한 문의 상세로 옮긴다.
const requestInquiry = async (_values: InquiryFormValues) => {};

/**
 * 1:1 문의를 작성하는 모달입니다. Figma 1:1 문의 시안(22776:237612, 22796:240049)을 따릅니다.
 *
 * @remarks
 * - 열려 있는 동안에만 렌더링합니다. 닫으면 사라져 작성하던 값이 남지 않습니다.
 * - 제목, 이메일, 카테고리, 내용을 올바르게 채워야 문의 등록 버튼이 켜집니다. 사진은 선택입니다. 시안은 내용도 선택이지만 FI-FE와 같이 필수입니다.
 * - 머리말과 버튼은 고정하고 가운데만 스크롤합니다. 창이 카드(672px)보다 낮으면 카드가 창 높이에 맞춰 줄어듭니다.
 *
 * @param onClose - 닫기, 취소, 배경 클릭, Esc, 등록 성공 때 호출합니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * {isOpen && <InquiryModal onClose={() => setIsOpen(false)} />}
 * ```
 */
const InquiryModal = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations("InquiryModal");
  const { addToast } = useToast();
  const titleId = useId();
  const methods = useForm<InquiryFormValues>({
    mode: "onTouched",
    defaultValues: { title: "", email: "", category: null, content: "", images: [] },
  });
  const { isValid, isSubmitting } = methods.formState;

  const submitInquiry = async (values: InquiryFormValues) => {
    try {
      await requestInquiry(values);
      addToast(t("submitSucceeded"), "success");
      onClose();
    } catch {
      addToast(t("submitFailed"), "error");
    }
  };

  return (
    <ModalLayout
      isOpen
      onClose={onClose}
      labelledBy={titleId}
      roundedClassName="rounded-3xl"
      dimClassName="bg-[#333333]/[0.66]"
      className="h-[672px] max-h-[calc(100vh-40px)] w-[420px] shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
    >
      <div className="flex shrink-0 items-center justify-between py-6 pl-6 pr-8">
        <h2 id={titleId} className="text-h2-bold text-labelsVibrant-primary">
          {t("title")}
        </h2>
        <button
          type="button"
          aria-label={t("close")}
          onClick={onClose}
          className="text-neutralInversed-normal-default"
        >
          <Icon name="X01" size={20} />
        </button>
      </div>

      <FormProvider {...methods}>
        <form
          noValidate
          onSubmit={methods.handleSubmit(submitInquiry)}
          className="flex min-h-0 flex-1 flex-col"
        >
          {/* 오른쪽 28px 여백은 스크롤바 14px과 나머지 14px로 나뉜다. */}
          <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pb-8 pl-7 pr-3.5 pc-scrollbar">
            <InquiryTextField
              name="title"
              label={t("titleLabel")}
              placeholder={t("titlePlaceholder")}
              maxLength={INQUIRY_TITLE_MAX_LENGTH}
              validation={{
                required: t("titlePlaceholder"),
                validate: (value) => !!String(value).trim() || t("titlePlaceholder"),
              }}
            />
            <InquiryEmailField />
            <InquiryCategorySelect />
            <InputField
              name="content"
              label={
                <>
                  {t("contentLabel")}{" "}
                  <RequiredText className="text-body2-medium text-brand-strong-default" />
                </>
              }
              // 공통 라벨에 있는 좌우 4px 여백만큼 당겨 다른 칸의 라벨과 왼쪽 끝을 맞춘다.
              labelClassName="-mx-1 text-body2-semibold text-layout-header-default"
              placeholder={t("contentPlaceholder")}
              maxLength={INQUIRY_CONTENT_MAX_LENGTH}
              aria-required
              validation={{
                required: t("contentRequired"),
                validate: (value) => !!String(value).trim() || t("contentRequired"),
              }}
            />
            <InquiryImageField />
          </div>

          <div className="flex shrink-0 gap-[15px] px-7 pb-6 pt-4">
            {/* 시안의 취소 버튼은 테두리 없는 회색 바탕이라 공통 Button 변형에 없어 ReportModal과 같은 클래스로 그린다. */}
            <Button
              ignoreBase
              onClick={onClose}
              className="h-12 w-[108px] shrink-0 rounded-[10px] text-body1-semibold text-neutral-normal-default transition-colors duration-150 bg-fill-neutral-strong-default flex-center hover:text-neutral-normal-hover hover:bg-fill-neutral-strong-hover active:text-neutral-normal-pressed active:bg-fill-neutral-strong-pressed"
            >
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              size="big"
              disabled={!isValid}
              loading={isSubmitting}
              className="flex-1"
            >
              {t("submit")}
            </Button>
          </div>
        </form>
      </FormProvider>
    </ModalLayout>
  );
};

export default InquiryModal;
