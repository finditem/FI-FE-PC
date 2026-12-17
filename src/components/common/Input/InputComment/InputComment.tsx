"use client";

import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import { ChangeEvent, Dispatch, SetStateAction, useId, useRef } from "react";
import { useTranslations } from "next-intl";
import InputCommentImageSection from "./_internal/InputCommentImageSection";
import Icon from "../../Icon/Icon";
import { cn, fileInputHandler, textareaAutoResize, textareaSubmitKeyHandler } from "@/utils";

/**
 * 댓글·채팅 입력 UI(이미지 첨부 + 텍스트 + 전송 버튼)를 제공하는 공통 컴포넌트입니다.
 *
 * @remarks
 * - `FormProvider` + `useForm`으로 폼을 감싸고, `form`의 `onSubmit`에서 전송 로직을 처리해야 합니다.
 * - 첨부 이미지 상태(`images`, `setImages`)는 사용처에서 관리합니다. 한 번에 최대 5장까지 첨부됩니다.
 * - submit 시 form 값과 `images`를 모아 API를 호출하고, 성공하면 `methods.reset()`과 `setImages([])`로 초기화합니다.
 * - Enter는 전송, Shift+Enter는 줄바꿈입니다. 입력칸은 내용에 맞춰 최대 120px까지 늘어납니다.
 * - 전송 버튼은 입력값이나 첨부 이미지가 있을 때만 눌리며, Figma처럼 입력값이 있거나 hover·focus 중이면 진한 초록색이 됩니다.
 *
 * @author hyungjun
 */

interface InputCommentFieldProps {
  /** react-hook-form 필드명 */
  name: string;
  /** 입력값 검증 규칙 */
  validation?: RegisterOptions;
  /** 입력, 이미지 첨부, 전송을 모두 막습니다. (default: false) */
  disabled?: boolean;
  /** 첨부 이미지 파일 배열. 사용처 state에서 전달합니다. */
  images: File[];
  /** 첨부 이미지 state setter. 사용처에서 전달합니다. */
  setImages: Dispatch<SetStateAction<File[]>>;
}

/**
 * @example
 * ```tsx
 * const [images, setImages] = useState<File[]>([]);
 * const methods = useForm();
 *
 * const onSubmit = (data) => {
 *   // 댓글 API 호출(이미지는 S3 업로드 후 URL 수신)
 *   // 성공 시 methods.reset(); setImages([]);
 * };
 *
 * <FormProvider {...methods}>
 *   <form onSubmit={methods.handleSubmit(onSubmit)}>
 *     <InputComment name="content" images={images} setImages={setImages} />
 *   </form>
 * </FormProvider>
 * ```
 */

const InputCommentField = ({
  name,
  validation,
  disabled,
  images,
  setImages,
}: InputCommentFieldProps) => {
  const t = useTranslations("InputComment");
  const { control } = useFormContext();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  // 한 화면에 입력창이 여러 개여도 라벨과 파일 input이 서로 엇갈리지 않도록 고유 id를 쓴다.
  const fileInputId = useId();

  return (
    <>
      {images.length > 0 && <InputCommentImageSection images={images} setImages={setImages} />}
      <Controller
        name={name}
        control={control}
        rules={validation}
        render={({ field }) => {
          const { ref: _ref, onChange: _onChange, ...fieldRest } = field;
          const canSubmit = !!field.value?.trim() || images.length > 0;

          return (
            <div className="group flex w-full flex-row items-end gap-2 overflow-y-visible">
              <label
                htmlFor={fileInputId}
                className={cn(
                  "size-11 shrink-0 rounded-full bg-fill-neutral-strong-default flex-center",
                  disabled ? "cursor-not-allowed" : "cursor-pointer"
                )}
                aria-label={t("attachAriaLabel")}
              >
                <Icon
                  name="Image"
                  size={20}
                  className={
                    disabled
                      ? "text-neutralInversed-normal-disabled"
                      : "text-neutralInversed-normal-default"
                  }
                />
              </label>
              <input
                id={fileInputId}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                disabled={disabled}
                onChange={(e) => fileInputHandler(e, images, setImages)}
              />

              <textarea
                ref={(el) => {
                  field.ref(el);
                  textareaRef.current = el;
                }}
                rows={1}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                  field.onChange(e);
                  textareaAutoResize(e.target);
                }}
                onKeyDown={(e) => textareaSubmitKeyHandler(e, textareaRef)}
                className={cn(
                  "max-h-[120px] min-h-11 min-w-0 flex-1 resize-none overflow-y-hidden rounded-[24px] px-4 py-2.5 text-body1-medium text-neutral-strong-enteredSelected outline-none bg-fill-neutral-strong-default",
                  "placeholder:text-neutral-strong-placeholder group-hover:placeholder:text-neutral-strong-hover",
                  "disabled:cursor-not-allowed disabled:text-neutral-strong-disabled disabled:placeholder:text-neutral-strong-disabled"
                )}
                placeholder={t("placeholder")}
                disabled={disabled}
                maxLength={250}
                {...fieldRest}
              />

              <button
                type="submit"
                className={cn(
                  "size-11 shrink-0 rounded-full transition-colors duration-150 flex-center",
                  disabled
                    ? "bg-fill-brand-normal-disabled"
                    : cn(
                        "group-focus-within:bg-fill-brand-strong-default group-hover:bg-fill-brand-strong-default",
                        canSubmit ? "bg-fill-brand-strong-default" : "bg-fill-brand-normal-default"
                      )
                )}
                aria-label={t("submitAriaLabel")}
                disabled={disabled || !canSubmit}
              >
                <Icon name="SendArrow" size={20} className="text-white" />
              </button>
            </div>
          );
        }}
      />
    </>
  );
};

export default InputCommentField;
