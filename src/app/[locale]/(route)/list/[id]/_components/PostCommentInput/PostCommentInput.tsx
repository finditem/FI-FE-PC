"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Icon, InputField } from "@/components/common";
import { CommentImagePreviewList, GuestLoginModal } from "@/components/domain";
import { MOCK_COMMENT_WRITER, MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";
import { cn, fileInputHandler } from "@/utils";
import { useSubmitComment } from "../../_hooks/useSubmitComment/useSubmitComment";

const ACTION_BUTTON_STYLE = "h-11 rounded-[10px] flex-center";

interface CommentFormValues {
  content: string;
}

interface PostCommentInputProps {
  /** 댓글 등록에 성공했을 때 등록된 댓글과 함께 호출합니다. */
  onSubmitted: (comment: CommentItemType) => void;
}

/**
 * 댓글 목록 아래의 댓글 입력 칸입니다. Figma `FNC-029_게시글_상세조회_PC`의 `Comment Composer`를 따릅니다.
 *
 * @remarks
 * - 왼쪽에 쓰는 사람의 프로필 사진, 오른쪽에 공통 `InputField`를 두고, 그 아래 오른쪽에 이미지 첨부와 댓글 등록 버튼을 둡니다.
 * - 이미지 첨부 버튼으로 이미지를 최대 5장 고르면 Figma `FNC-033_댓글_답글_이미지첨부_PC`대로 입력 칸 안쪽 위에 `CommentImagePreviewList`로 보여 줍니다. 5장을 넘겨 고르면 `fileInputHandler`가 넘친 만큼 버립니다.
 * - 등록 버튼은 내용이나 첨부 이미지가 있을 때만 눌리고 진한 초록색이 됩니다. 등록에 성공하면 입력 칸과 첨부 이미지를 비웁니다.
 * - 로그인하지 않았으면 등록을 눌렀을 때 공통 `GuestLoginModal`을 띄웁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostCommentInput onSubmitted={addComment} />
 * ```
 */
const PostCommentInput = ({ onSubmitted }: PostCommentInputProps) => {
  const t = useTranslations("PostCommentInput");
  const methods = useForm<CommentFormValues>({ defaultValues: { content: "" } });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const fileInputId = useId();
  const content = useWatch({ control: methods.control, name: "content" });

  const { isPending, submitComment } = useSubmitComment({
    onLoginRequired: () => setIsLoginModalOpen(true),
    onSuccess: (comment) => {
      onSubmitted(comment);
      methods.reset();
      setImages([]);
    },
  });

  const canSubmit = (!!content.trim() || images.length > 0) && !isPending;

  return (
    <>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(({ content }) =>
            submitComment(content, undefined, images)
          )}
          className="flex flex-col gap-6"
        >
          {/* Figma에서 입력 칸 아래 안내 문구 줄(16px)과 버튼 사이가 8px이라, 안내 문구가 없을 때도 입력 칸과 버튼 사이를 28px로 맞춘다. */}
          <div className="flex gap-5">
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-fill-neutral-strong-default">
              {MOCK_LIST_DETAIL_VIEWER.isLoggedIn ? (
                <Image
                  src={MOCK_COMMENT_WRITER.profileImage}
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
              attachment={
                images.length > 0 && (
                  <CommentImagePreviewList
                    images={images}
                    onRemove={(index) => setImages(images.filter((_, i) => i !== index))}
                  />
                )
              }
            />
          </div>

          <div className="flex justify-end gap-3.5">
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
              {t("submit")}
            </button>
          </div>
        </form>
      </FormProvider>

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default PostCommentInput;
