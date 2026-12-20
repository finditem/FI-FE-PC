"use client";
"use no memo";

import { InputHTMLAttributes, MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { RegisterOptions, useFormContext, useWatch } from "react-hook-form";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";
import RequiredText from "../../RequiredText/RequiredText";
import DeleteButton from "../_internal/DeleteButton/DeleteButton";
import { useFormInput } from "../_internal/_hooks/useFormInput";
import { EMAIL_DOMAINS } from "./constantInputEmail";

/**
 * 이메일 아이디를 입력하면 아래에 도메인을 붙인 이메일을 추천하는 둥근 입력 공통 컴포넌트입니다. Figma Input 섹션 Component 77을 따릅니다.
 *
 * @remarks
 * - `react-hook-form`의 `FormProvider` 하위에서 사용해야 합니다. 추천 이메일을 누르면 `setValue`로 값을 바꿉니다.
 * - 입력 중이고 값에 `@`가 없을 때만 추천 이메일을 보여 주며, 추천 이메일을 누르면 `@`가 붙어 추천이 사라집니다.
 *   추천 이메일은 Figma처럼 한 줄로 두고, 넘치면 가로로 스크롤합니다.
 * - 포커스 중에는 오른쪽에 삭제 버튼을, 포커스가 없을 때는 아래 화살표를 보여 줍니다. 입력값이 있거나 포커스 중이면 테두리가 초록색이 됩니다.
 * - 추천 이메일과 삭제 버튼은 눌러도 입력칸 포커스를 잃지 않도록 `mousedown` 기본 동작을 막습니다.
 * - `required`이면 빈 입력칸의 안내 문구 뒤에 초록색 `*`를 붙입니다. 브라우저 기본 검사 말풍선이 뜨지 않도록 input에는 `aria-required`로만 전달하므로, 필수 검사는 `validation`으로 지정합니다.
 *
 * @author suhyeon
 */

interface InputEmailProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 폼 상태 관리를 위한 고유 식별자 (필수) */
  name: string;
  /** `react-hook-form`의 유효성 검사 규칙 객체 */
  validation?: RegisterOptions;
}

/**
 * @example
 * ```tsx
 * <FormProvider {...methods}>
 *   <InputEmail name="email" placeholder={t("emailPlaceholder")} aria-label={t("emailLabel")} required />
 * </FormProvider>
 * ```
 */

const preventBlur = (e: MouseEvent) => e.preventDefault();

const InputEmail = ({
  name,
  validation,
  placeholder,
  required,
  disabled,
  className,
  ...props
}: InputEmailProps) => {
  const t = useTranslations("InputEmail");
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();
  const { onDelete } = useFormInput();

  const value = String(useWatch({ name }) ?? "");
  const hasValue = value.length > 0;
  const showSuggestions = hasValue && !value.includes("@") && !disabled;

  return (
    <div className={cn("group flex w-full flex-col gap-2", className)}>
      <div className="relative">
        <input
          id={name}
          type="email"
          {...props}
          disabled={disabled}
          aria-required={required}
          placeholder={placeholder}
          className={cn(
            "h-12 w-full rounded-full border pl-4 pr-10 text-body1-medium text-layout-header-default outline-none bg-fill-neutral-subtle-default",
            "placeholder:font-normal placeholder:text-neutral-strong-placeholder",
            hasValue ? "border-brand-normal-default" : "border-neutral-normal-default",
            "focus:border-brand-normal-default",
            "disabled:cursor-not-allowed disabled:border-neutral-normal-disabled disabled:font-normal disabled:text-neutral-strong-placeholder disabled:bg-fill-neutral-strong-disabled",
            !!errors[name] && "!border-system-warning"
          )}
          {...register(name, validation)}
        />

        {/* 안내 문구 뒤 필수 표시. 같은 글자를 투명하게 깔아 `*` 위치를 문구 끝에 맞춘다. */}
        {required && !hasValue && placeholder && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-4 flex items-center"
          >
            <span className="invisible text-body1-regular">{placeholder}</span>
            {/* TODO(수현): 확인 필요 - Figma `*`(#00b76e, 14px/500)는 RequiredText 기본 색(#0aa874)과 달라 brand-strong 토큰으로 덮어쓴다. */}
            <RequiredText className="text-body2-medium text-brand-strong-default" />
          </span>
        )}

        {/* DeleteButton의 flex-center가 hidden보다 우선해, 보이기·숨기기는 감싸는 span에서 정한다. */}
        {!disabled && (
          <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 group-focus-within:block">
            <DeleteButton value={value} onDelete={() => onDelete(name)} onMouseDown={preventBlur} />
          </span>
        )}

        {!disabled && (
          <Icon
            name="ArrowDown"
            size={12}
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-neutralInversed-normal-default group-focus-within:hidden"
          />
        )}
      </div>

      {showSuggestions && (
        <ul className="hidden gap-1 no-scrollbar group-focus-within:flex">
          {EMAIL_DOMAINS.map((domain) => {
            const email = `${value}@${domain}`;

            return (
              <li key={domain} className="shrink-0">
                <button
                  type="button"
                  aria-label={t("suggestionAriaLabel", { email })}
                  onMouseDown={preventBlur}
                  onClick={() => setValue(name, email, { shouldDirty: true, shouldValidate: true })}
                  className="h-[21px] rounded-full px-1.5 text-caption2-regular text-layout-header-default bg-fill-neutral-strong-default"
                >
                  {email}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default InputEmail;
