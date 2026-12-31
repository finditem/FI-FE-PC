"use client";
"use no memo";

import { InputHTMLAttributes, ReactNode, useId } from "react";
import { useFormContext } from "react-hook-form";
import type { RegisterOptions } from "react-hook-form";
import { RequiredText } from "@/components";
import { cn } from "@/utils";
import type { InquiryFormValues } from "../../../../_types/InquiryFormValues";

interface InquiryTextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 연결할 폼 값 */
  name: "title" | "email";
  /** 입력칸 위 라벨. 뒤에 필수 표시(`*`)를 붙입니다. */
  label: string;
  /** `react-hook-form`의 유효성 검사 규칙 */
  validation: RegisterOptions<InquiryFormValues, "title" | "email">;
  /** 입력칸 바로 아래에 그릴 요소 (이메일 추천 등) */
  children?: ReactNode;
}

/**
 * 1:1 문의 모달의 한 줄 입력칸입니다. Figma `Caret`(3604:36930)의 60px 칸을 따릅니다.
 *
 * @remarks
 * - `FormProvider` 안에서 씁니다. 공통 `InputText`는 48px 회색 칸이라 모양이 달라 따로 그립니다.
 * - 오류 문구는 시안에 없어 공통 입력칸의 빨간 테두리와 12px 문구를 따르고, 입력칸과 `aria-describedby`로 잇습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryTextField name="title" label={t("titleLabel")} validation={{ required: t("titlePlaceholder") }} />
 * ```
 */
const InquiryTextField = ({
  name,
  label,
  validation,
  children,
  ...props
}: InquiryTextFieldProps) => {
  const inputId = useId();
  const {
    register,
    formState: { errors },
  } = useFormContext<InquiryFormValues>();
  const errorMessage = errors[name]?.message;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-body2-semibold text-layout-header-default">
        {label} <RequiredText className="text-body2-medium text-brand-strong-default" />
      </label>
      <input
        id={inputId}
        aria-required
        aria-invalid={!!errorMessage}
        aria-describedby={errorMessage ? errorId : undefined}
        {...props}
        {...register(name, validation)}
        className={cn(
          "h-[60px] w-full rounded-[10px] border bg-white px-[19px] text-body1-medium text-layout-header-default outline-none placeholder:text-neutral-normal-placeholder",
          errorMessage
            ? "border-system-warning"
            : "border-divider-default hover:border-neutral-normal-hover focus:border-brand-normal-default"
        )}
      />
      {children}
      {errorMessage && (
        <p id={errorId} role="alert" className="px-1 text-caption1-regular text-system-warning">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default InquiryTextField;
