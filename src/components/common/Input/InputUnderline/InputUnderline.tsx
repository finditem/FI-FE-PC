"use client";
"use no memo";

import { InputHTMLAttributes } from "react";
import { RegisterOptions, useFormContext, useWatch } from "react-hook-form";
import { cn } from "@/utils";
import RequiredText from "../../RequiredText/RequiredText";
import Counter from "../_internal/Counter/Counter";

/**
 * 아래 테두리만 있는 한 줄 입력 공통 컴포넌트입니다. 글쓰기 화면의 제목처럼 글자 수 제한이 있는 입력에 씁니다. Figma Input 섹션 Component 85(Type=Title)를 따릅니다.
 *
 * @remarks
 * - `react-hook-form`의 `FormProvider` 하위에서 사용해야 합니다.
 * - 오른쪽에 `현재 글자 수/maxLength`를 보여 주며, `maxLength`는 입력 길이도 함께 제한합니다.
 * - `required`이면 빈 입력칸의 안내 문구 뒤에 초록색 `*`를 붙입니다. 브라우저 기본 검사 말풍선이 뜨지 않도록 input에는 `aria-required`로만 전달하므로, 필수 검사는 `validation`으로 지정합니다.
 * - 같은 모양의 선택 버튼은 `SelectUnderline`을 씁니다.
 *
 * @author suhyeon
 */

interface InputUnderlineProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 폼 상태 관리를 위한 고유 식별자 (필수) */
  name: string;
  /** 최대 글자 수. 오른쪽 글자 수 표시에도 쓰입니다. (default: 50) */
  maxLength?: number;
  /** `react-hook-form`의 유효성 검사 규칙 객체 */
  validation?: RegisterOptions;
}

/**
 * @example
 * ```tsx
 * <FormProvider {...methods}>
 *   <InputUnderline
 *     name="title"
 *     placeholder={t("titlePlaceholder")}
 *     aria-label={t("titleLabel")}
 *     required
 *     validation={{ required: true }}
 *   />
 * </FormProvider>
 * ```
 */

const InputUnderline = ({
  name,
  maxLength = 50,
  validation,
  placeholder,
  required,
  className,
  ...props
}: InputUnderlineProps) => {
  const { register } = useFormContext();
  const value = String(useWatch({ name }) ?? "");

  return (
    <div
      className={cn("flex items-center gap-3 border-b border-divider-default px-5 py-6", className)}
    >
      <div className="relative min-w-0 flex-1">
        <input
          id={name}
          type="text"
          {...props}
          aria-required={required}
          placeholder={placeholder}
          maxLength={maxLength}
          className="bg-transparent w-full text-body1-medium text-neutral-normal-default outline-none placeholder:text-neutral-normal-placeholder"
          {...register(name, validation)}
        />

        {/* 안내 문구 뒤 필수 표시. 같은 글자를 투명하게 깔아 `*` 위치를 문구 끝에 맞춘다. */}
        {required && !value && placeholder && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center"
          >
            <span className="invisible text-body1-medium">{placeholder}</span>
            <RequiredText className="text-body1-medium" />
          </span>
        )}
      </div>

      <span className="shrink-0 text-body2-regular text-neutral-normal-placeholder">
        <Counter isLength={value.length} maxLength={maxLength} />
      </span>
    </div>
  );
};

export default InputUnderline;
