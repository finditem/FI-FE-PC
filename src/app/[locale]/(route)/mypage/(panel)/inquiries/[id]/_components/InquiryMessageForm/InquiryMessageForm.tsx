"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useTranslations } from "next-intl";
import { InputComment } from "@/components";
import { useToast } from "@/context/ToastContext";

interface InquiryMessageFormValues {
  message: string;
}

/**
 * 문의 상세 화면 맨 아래에 고정된 추가 메시지 입력 줄입니다. Figma `Action`(22758:236997)을 따릅니다.
 *
 * @remarks
 * - 사이드 패널(440px) 오른쪽 전체를 차지하며, 스크롤해도 화면 아래에 남습니다. 화면은 이 줄의 높이(80px)만큼 아래를 비워야 합니다.
 * - 내용이나 사진이 있을 때만 보내고, 보내면 입력칸을 비우고 성공 토스트를 띄웁니다.
 * - 보낸 메시지를 화면에 쌓는 모양은 시안에 없어 그리지 않습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryMessageForm />
 * ```
 */
const InquiryMessageForm = () => {
  const t = useTranslations("MyPageInquiries");
  const { addToast } = useToast();
  const methods = useForm<InquiryMessageFormValues>({ defaultValues: { message: "" } });
  const [images, setImages] = useState<File[]>([]);

  const sendMessage: SubmitHandler<InquiryMessageFormValues> = ({ message }, event) => {
    if (!message.trim() && images.length === 0) return;

    // TODO(지권): 문의 댓글 API(`usePostUserInquiry`)를 옮길 때 성공 응답 뒤에 비우고 토스트를 띄운다.
    methods.reset();
    setImages([]);
    // 공통 입력칸은 Enter로 보낼 때만 늘어난 높이를 되돌리므로, 전송 버튼으로 보낸 경우를 위해 여기서도 되돌린다.
    event?.target.querySelector("textarea")?.style.removeProperty("height");
    addToast(t("messageSent"), "success");
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(sendMessage)}
        aria-label={t("messageFormLabel")}
        className="fixed bottom-0 left-[440px] right-0 z-10 bg-white px-4 pb-6 pt-3 shadow-[0_0_10px_rgba(0,0,0,0.1)]"
      >
        <InputComment name="message" images={images} setImages={setImages} />
      </form>
    </FormProvider>
  );
};

export default InquiryMessageForm;
