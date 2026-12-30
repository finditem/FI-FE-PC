"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Icon, InputField } from "@/components/common";
import { cn, fileInputHandler } from "@/utils";
import CommentImagePreviewList from "../../../CommentImagePreviewList/CommentImagePreviewList";

const ACTION_BUTTON_STYLE = "h-11 rounded-[10px] flex-center";

interface ReplyFormValues {
  reply: string;
}

interface ReplyFormProps {
  /** 답글을 다는 댓글 작성자의 닉네임. 입력 칸 안내 문구에 씁니다. */
  nickname: string;
  /** 취소 버튼을 눌렀을 때 호출합니다. */
  onCancel: () => void;
  /** 답글 등록 버튼을 눌렀을 때 앞뒤 공백을 지운 내용, 첨부 이미지와 함께 호출합니다. 등록에 성공하면 `true`를 돌려줍니다. */
  onSubmit: (content: string, images: File[]) => Promise<boolean>;
}

/**
 * 댓글 아래에 여는 답글 작성 칸입니다. Figma `FNC-033_댓글_답글_PC`의 답글 `Comment Composer`를 따릅니다.
 *
 * @remarks
 * - PC는 화면 아래 공통 댓글 입력 칸을 쓰지 않고, 답글을 다는 댓글 바로 아래에 이 칸을 엽니다.
 * - 왼쪽에 답글 화살표, 오른쪽에 공통 `InputField`를 두고, 그 아래 오른쪽에 취소·이미지 첨부·답글 등록 버튼을 둡니다.
 * - 이미지 첨부 버튼으로 이미지를 최대 5장 고르면 Figma `FNC-033_댓글_답글_이미지첨부_PC`대로 입력 칸 안쪽 위에 `CommentImagePreviewList`로 보여 줍니다.
 * - 등록 버튼은 내용이나 첨부 이미지가 있을 때만 눌리고, 요청 중에는 입력 칸과 버튼을 막습니다. 등록에 실패하면 내용과 이미지를 그대로 둡니다.
 * - 입력 칸 이름이 `reply`로 고정되어 있어 한 화면에 하나만 열어야 합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReplyForm
 *   nickname={comment.authorResponse.nickName}
 *   onCancel={closeReplyForm}
 *   onSubmit={(content, images) => onSubmitReply(content, comment.id, images)}
 * />
 * ```
 */
const ReplyForm = ({ nickname, onCancel, onSubmit }: ReplyFormProps) => {
  const t = useTranslations("CommentList");
  const methods = useForm<ReplyFormValues>({ defaultValues: { reply: "" } });
  const [isPending, setIsPending] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const fileInputId = useId();
  const content = useWatch({ control: methods.control, name: "reply" });

  const canSubmit = (!!content.trim() || images.length > 0) && !isPending;

  const submit = async ({ reply }: ReplyFormValues) => {
    if (!canSubmit) return;

    setIsPending(true);
    try {
      if (await onSubmit(reply.trim(), images)) {
        methods.reset();
        setImages([]);
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(submit)} className="flex gap-2.5">
        <Icon name="ArrowCurveLeftRight" size={20} className="mt-1 shrink-0" />

        {/* Figma에서 입력 칸 아래 안내 문구 줄(16px)과 버튼 사이가 8px이라, 안내 문구가 없을 때도 입력 칸과 버튼 사이를 28px로 맞춘다. */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <InputField
            name="reply"
            wrapperClassName="gap-0"
            aria-label={t("replyInputAriaLabel")}
            placeholder={t("replyPlaceholder", { nickname })}
            disabled={isPending}
            autoFocus
            attachment={
              images.length > 0 && (
                <CommentImagePreviewList
                  images={images}
                  onRemove={(index) => setImages(images.filter((_, i) => i !== index))}
                />
              )
            }
          />

          <div className="flex justify-end gap-3.5">
            <button
              type="button"
              onClick={onCancel}
              className={cn(
                ACTION_BUTTON_STYLE,
                "border border-neutral-normal-default px-[13px] text-body2-semibold text-neutral-normal-default bg-fill-neutral-normal-default hover:border-neutral-normal-hover hover:text-neutral-normal-hover active:bg-fill-neutral-normal-pressed"
              )}
            >
              {t("cancelReply")}
            </button>
            <label
              htmlFor={fileInputId}
              aria-label={t("attachAriaLabel")}
              className={cn(
                ACTION_BUTTON_STYLE,
                "w-12 cursor-pointer text-neutral-normal-default bg-fill-neutral-strong-default"
              )}
            >
              <Icon name="Image" size={20} />
            </label>
            <input
              id={fileInputId}
              type="file"
              accept="image/*"
              multiple
              hidden
              disabled={isPending}
              onChange={(event) => fileInputHandler(event, images, setImages)}
            />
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
              {t("submitReply")}
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default ReplyForm;
