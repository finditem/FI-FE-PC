"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Icon, InputField } from "@/components/common";
import { GuestLoginModal } from "@/components/domain";
import { MOCK_COMMENT_WRITER, MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";
import { cn } from "@/utils";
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
 * - 등록 버튼은 내용이 있을 때만 눌리고 진한 초록색이 됩니다. 등록에 성공하면 입력 칸을 비웁니다.
 * - 로그인하지 않았으면 등록을 눌렀을 때 공통 `GuestLoginModal`을 띄웁니다.
 * - 이미지 첨부는 아직 버튼만 있습니다.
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
  const content = useWatch({ control: methods.control, name: "content" });

  const { isPending, submitComment } = useSubmitComment({
    onLoginRequired: () => setIsLoginModalOpen(true),
    onSuccess: (comment) => {
      onSubmitted(comment);
      methods.reset();
    },
  });

  const canSubmit = !!content.trim() && !isPending;

  return (
    <>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(({ content }) => submitComment(content))}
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
            />
          </div>

          <div className="flex justify-end gap-3.5">
            {/* TODO(수현): 답글 이미지 첨부 시안(FNC-033)을 옮길 때 사진을 고르고 입력 칸 위에 미리 보기를 그린다. */}
            <button
              type="button"
              aria-label={t("attachAriaLabel")}
              className={cn(ACTION_BUTTON_STYLE, "w-12 bg-fill-neutral-strong-default")}
            >
              <Icon name="Image" size={20} />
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

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default PostCommentInput;
