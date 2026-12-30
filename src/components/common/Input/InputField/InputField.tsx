"use client";
"use no memo";

import { ReactNode, TextareaHTMLAttributes, useId } from "react";
import { cn } from "@/utils";
import { RegisterOptions, useFormContext, useWatch } from "react-hook-form";
import DeleteButton from "../_internal/DeleteButton/DeleteButton";
import Label from "../_internal/Label/Label";
import Caption from "../_internal/Caption/Caption";
import Counter from "../_internal/Counter/Counter";
import { useFormInput } from "../_internal/_hooks/useFormInput";

/**
 * 서술형 텍스트를 작성할 수 있는 input 공통 컴포넌트 입니다.
 *
 * @remarks
 * - `react-hook-form`의 `FormProvider` 하위에서 사용해야 합니다.
 * - 실시간 검증을 위해 `mode: "onChange"` 설정 및 "use no memo"가 필요할 수 있습니다.
 * - 입력칸 높이는 Figma에 맞춰 120px로 고정되며, 내용이 넘치면 입력칸 안에서 스크롤됩니다.
 * - 입력값이 있으면 테두리가 진해지고 오른쪽 위에 삭제 버튼이 나타납니다. 비활성화되면 삭제 버튼을 숨깁니다.
 * - 오류가 있으면 `aria-invalid`를 붙이고, 입력칸 아래 안내 문구를 `aria-describedby`로 연결합니다.
 *
 * @author suhyeon
 */

interface InputFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 폼 상태 관리를 위한 고유 식별자 (필수) */
  name: string;
  /** 필드 상단에 표시될 라벨 */
  label?: ReactNode;
  /** 라벨 스타일 커스터마이즈 (default: 'text-body2-regular text-layout-body-default') */
  labelClassName?: string;
  /** 라벨과 입력 영역 사이 간격 등 최상위 래퍼 스타일 (default: 'gap-1') */
  wrapperClassName?: string;
  /** 기본 가이드라인 또는 입력 규칙 메시지 */
  rule?: string;
  /** `react-hook-form`의 유효성 검사 규칙 객체 */
  validation?: RegisterOptions;
}

/**
 * @example
 * ```tsx
 * <FormProvider {...methods}>
 *   <form onSubmit={methods.handleSubmit(onSubmit)}>
 *     <InputField
 *       name="reason"
 *       validation={{ maxLength: { value: 300, message: t("reasonMaxLength") } }}
 *       label={t("reasonLabel")}
 *       rule={t("reasonRule")}
 *       placeholder={t("reasonPlaceholder")}
 *     />
 *   </form>
 * </FormProvider>
 * ```
 */

const InputField = ({
  name,
  label,
  labelClassName = "text-body2-regular text-layout-body-default",
  wrapperClassName = "gap-1",
  validation,
  rule,
  maxLength: maxLengthProp,
  disabled,
  ...props
}: InputFieldProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const { onDelete } = useFormInput();
  const captionId = useId();

  const isValueStr = String(useWatch({ name }) ?? "");
  const hasValue = !!isValueStr.trim();

  const maxLengthFromValidation =
    typeof validation?.maxLength === "number" ? validation.maxLength : validation?.maxLength?.value;
  const maxLength = maxLengthFromValidation ?? maxLengthProp;

  return (
    <div className={cn("flex w-full flex-col", wrapperClassName)}>
      <Label name={name} label={label} className={cn("px-1", labelClassName)} />

      {/* 입력창과 안내 문구는 항상 gap-1로 붙여, 라벨과의 간격(wrapperClassName)과 독립적으로 유지한다. */}
      <div className="flex flex-col gap-1">
        <div className="relative">
          <textarea
            id={name}
            aria-invalid={!!errors[name] || undefined}
            aria-describedby={captionId}
            {...props}
            disabled={disabled}
            className={cn(
              "block h-[120px] w-full resize-none rounded-[10px] border bg-white p-3 text-body1-regular text-neutral-strong-enteredSelected outline-none",
              "placeholder:text-neutral-strong-placeholder",
              hasValue ? "border-neutral-normal-enteredSelected" : "border-neutral-normal-default",
              "hover:border-neutral-normal-hover focus:border-neutral-normal-focused",
              "disabled:cursor-not-allowed disabled:border-neutral-normal-disabled disabled:text-neutral-strong-disabled disabled:bg-fill-neutral-strong-disabled disabled:placeholder:text-neutral-strong-disabled",
              hasValue && !disabled && "pr-9",
              !!errors[name] && "!border-system-warning"
            )}
            {...register(name, validation)}
            maxLength={maxLength}
          />

          {/* 삭제 버튼: Figma에서 아이콘 윗변이 입력칸 안쪽 여백(12px)에 맞춰져 있어 버튼 영역을 2px 올린다. */}
          {!disabled && (
            <DeleteButton
              value={isValueStr}
              className="absolute right-3 top-2.5"
              onDelete={() => onDelete(name)}
            />
          )}
        </div>

        {/* 안내 문구 */}
        <div className="flex w-full justify-between px-1 text-caption1-regular text-layout-body-default">
          <Caption
            id={captionId}
            hasError={!!errors[name]}
            errorMessage={errors[name]?.message as string}
            rule={rule}
          />

          {/* 글자 수 확인 */}
          <Counter isLength={isValueStr.length} maxLength={maxLength} />
        </div>
      </div>
    </div>
  );
};

export default InputField;
