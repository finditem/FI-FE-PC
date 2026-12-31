"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Icon, InputField } from "@/components";
import { MOCK_NOTICE_COMMENT_WRITER } from "@/mock/data";
import { cn } from "@/utils";

const ACTION_BUTTON_STYLE = "h-11 rounded-[10px] flex-center";

interface CommentFormValues {
  content: string;
}

interface NoticeCommentInputProps {
  /** 등록 버튼을 눌렀을 때 앞뒤 공백을 지운 내용과 함께 호출합니다. 등록에 성공하면 `true`를 돌려줍니다. */
  onSubmit: (content: string) => Promise<boolean>;
}

/**
 * 공지사항 댓글 목록 아래의 댓글 입력 칸입니다. Figma 공지사항 상세의 `Comment Composer`(22006:71021)를 따릅니다.
 *
 * @remarks
 * - 등록 버튼은 내용이 있을 때만 눌리고 진한 초록색이 됩니다. 등록에 성공하면 입력 칸을 비웁니다.
 * - 게시글 상세의 `PostCommentInput`과 모양이 같지만 그 라우트 전용이라 따로 둡니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeCommentInput onSubmit={submitComment} />
 * ```
 */
const NoticeCommentInput = ({ onSubmit }: NoticeCommentInputProps) => {
  const t = useTranslations("NoticeCommentInput");
  const methods = useForm<CommentFormValues>({ defaultValues: { content: "" } });
  const [isPending, setIsPending] = useState(false);
  const content = useWatch({ control: methods.control, name: "content" });
  const { isLoggedIn, profileImage } = MOCK_NOTICE_COMMENT_WRITER;

  const canSubmit = !!content.trim() && !isPending;

  const submit = async ({ content }: CommentFormValues) => {
    if (!canSubmit) return;

    setIsPending(true);
    try {
      if (await onSubmit(content.trim())) methods.reset();
    } finally {
      setIsPending(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(submit)} className="flex flex-col gap-6">
        {/* 입력 칸 아래에 보이지 않는 안내 문구 간격 4px이 있어, 시안의 28px 간격이 되도록 24px만 띄운다. */}
        <div className="flex gap-5">
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-fill-neutral-strong-default">
            {isLoggedIn && profileImage ? (
              <Image
                src={profileImage}
                alt={t("profileAlt")}
                fill
                sizes="40px"
                className="object-cover"
              />
            ) : (
              <Icon name="UserProfile" size={40} />
            )}
          </span>
          <InputField
            name="content"
            wrapperClassName="gap-0"
            aria-label={t("inputAriaLabel")}
            placeholder={t("placeholder")}
            disabled={isPending}
          />
        </div>

        <div className="flex justify-end gap-3.5">
          <button
            type="button"
            aria-label={t("attachAriaLabel")}
            className={cn(ACTION_BUTTON_STYLE, "w-12 bg-fill-neutral-strong-default")}
          >
            <Icon name="Image" size={20} className="text-neutral-normal-default" />
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className={cn(
              ACTION_BUTTON_STYLE,
              "w-[100px] text-body1-semibold text-brand-subtle-default transition-colors duration-150",
              canSubmit
                ? "bg-fill-brand-strong-default hover:bg-fill-brand-strong-hover active:bg-fill-brand-strong-pressed"
                : "bg-fill-brand-normal-default"
            )}
          >
            {t("submit")}
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default NoticeCommentInput;
