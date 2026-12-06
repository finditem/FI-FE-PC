"use client";
"use no memo";

import { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { RegisterOptions, useFormContext } from "react-hook-form";
import DeleteButton from "../_internal/DeleteButton/DeleteButton";
import Label from "../_internal/Label/Label";
import Caption from "../_internal/Caption/Caption";
import Counter from "../_internal/Counter/Counter";
import { useFormInput } from "../_internal/_hooks/useFormInput";
import Button from "../../Buttons/Button/Button";
import { BASE_STYLES, VARIANT_STYLES } from "../../Buttons/Button/constantButton";
import Icon from "../../Icon/Icon";

/**
 * 일반 텍스트, 비밀번호 입력 및 버튼 결합이 가능한 input 공통 컴포넌트입니다.
 *
 * @remarks
 * - `react-hook-form`의 `FormProvider` 하위에서 사용해야 합니다.
 * - 실시간 검증을 위해 `mode: "onChange"` 설정 및 "use no memo"가 필요할 수 있습니다.
 *
 * @author suhyeon
 */

interface InputType extends InputHTMLAttributes<HTMLInputElement> {
  /** 폼 상태 관리를 위한 고유 식별자 (필수) */
  name: string;
  /** 입력 필드의 타입 (default: 'text') */
  type?: string;
  /** `react-hook-form`의 유효성 검사 규칙 객체 */
  validation?: RegisterOptions;
  /** 입력 필드 비활성화 여부 */
  disabled?: boolean;
}

interface InputButtonType extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 텍스트 */
  btnLabel?: string;
  /** 버튼 클릭 핸들러 (현재 input의 value를 인자로 전달받음) */
  btnOnClick?: (value: string) => void;
  /** 버튼의 HTML 타입 */
  btnType?: "button" | "submit" | "reset";
  /** 버튼의 로딩 상태 표시 여부 */
  loading?: boolean;
}

export interface InputTextProps {
  /** 입력 필드 설정 객체 */
  inputOption: InputType;
  /** 필드 상단에 표시될 라벨 */
  label?: string;
  /** 라벨 글꼴 클래스. 화면마다 라벨 크기가 달라 바꿀 수 있게 둡니다. (default: 'text-body2-medium') */
  labelStyle?: string;
  /** 우측 결합 버튼 설정 객체 */
  btnOption?: InputButtonType;
  /** 하단 안내 문구 설정 객체 */
  caption?: {
    /** 성공(초록색) 상태 표시 여부 */
    isSuccess?: boolean;
    /** 성공 상태일 때 노출될 메시지 */
    successMessage?: string;
    /** 기본 가이드라인 또는 입력 규칙 메시지 */
    rule?: string;
    /** 우측 하단에 표시될 제한 시간(초) */
    timer?: number;
  };
}

/**
 * @example
 * ```tsx
 * // 1. 비밀번호 입력 (검증 규칙 포함)
 * <InputText
 *   inputOption={{
 *     name: "password",
 *     type: "password",
 *     validation: { required: "비밀번호는 필수입니다." }
 *   }}
 *   label="비밀번호"
 *   caption={{ rule: "8~16자 영문, 숫자 조합" }}
 * />
 *
 * // 2. 버튼 결합형 (이메일 중복 확인 등)
 * <InputText
 *   inputOption={{ name: "email" }}
 *   label="이메일"
 *   btnOption={{
 *     btnLabel: "중복확인",
 *     btnOnClick: (value) => handleCheckEmail(value)
 *   }}
 * />
 *
 * // 3. validation을 통한 입력 제한 및 우측 하단 최대 텍스트 안내
 * <InputText
 *   inputOption={{
 *     name: "nickname",
 *     maxLength: 10, // 최대 텍스트 입력 안내 (실시간 텍스트 수 체크)
 *     validation: {
 *       required: "닉네임을 입력해 주세요.",
 *       pattern: {
 *         value: /^[a-zA-Z0-9가-힣]+$/,
 *         message: "자음·모음 및 특수문자는 입력할 수 없습니다.",
 *       },
 *       minLength: {
 *         value: 2,
 *         message: "2~10자 사이의 닉네임을 입력해 주세요.",
 *       },
 *       maxLength: {
 *         value: 10,
 *         message: "2~10자 사이의 닉네임을 입력해 주세요.",
 *       },
 *     },
 *   }}
 *   label="닉네임"
 *   btnOption={{
 *     btnLabel: "중복 확인",
 *     btnOnClick: (value) => handleCheckNickname(value),
 *   }}
 * />
 * ```
 */

const BASE_INPUT_STYLE = cn(
  "flex flex-1 w-full min-w-0 items-center relative h-12 py-3 px-2 bg-fill-neutral-strong-default rounded-[10px] text-body1-regular text-neutral-strong-enteredSelected",
  "placeholder:text-neutral-strong-placeholder hover:text-neutral-strong-hover focus:outline-none focus:text-neutral-strong-focused",
  "disabled:text-neutral-strong-disabled disabled:bg-fill-neutral-strong-disabled autofill:text-neutral-strong-default",
  "autofill:shadow-[inset_0_0_0px_1000px_#f5f5f5] autofill:disabled:shadow-[inset_0_0_0px_1000px_#f5f5f5]"
);

const InputText = ({
  inputOption = { name: "" },
  label,
  labelStyle,
  btnOption = {},
  caption = {},
}: InputTextProps) => {
  const t = useTranslations("InputText");
  const { name, type = "text", validation, disabled } = inputOption;
  const { btnType = "button", btnOnClick, btnLabel, ...restBtnOption } = btnOption;
  const { isSuccess, successMessage, rule, timer } = caption;

  const {
    register,
    watch,
    formState: { errors, touchedFields, dirtyFields },
  } = useFormContext();

  const { onDelete } = useFormInput();

  const isValue = watch(name)?.trim();
  const isValueStr = (isValue ?? "").toString();

  const isPasswordType = type === "password";
  const togglePassword = isPasswordType;
  const [show, setShow] = useState(false);

  const actualType = isPasswordType ? (show ? "text" : "password") : type;

  const maxLength =
    typeof validation?.maxLength === "number" ? validation.maxLength : validation?.maxLength?.value;

  const showError = !!errors?.[name] && (touchedFields?.[name] || dirtyFields?.[name]);

  const hasCaption =
    (isSuccess && !!successMessage) ||
    !!errors[name]?.message ||
    !!rule ||
    !!maxLength ||
    (!!timer && timer > 0);

  return (
    <div className="flex w-full flex-col gap-2">
      {/* label */}
      <Label
        name={name}
        label={label}
        required={!!validation?.required}
        // 기본 글꼴과 labelStyle이 함께 붙으면 CSS 순서에 따라 기본 글꼴이 이길 수 있어 하나만 붙인다.
        className={cn(
          "flex items-center px-1 text-layout-header-default",
          labelStyle ?? "text-body2-medium"
        )}
      />

      <div className="flex w-full flex-row gap-2">
        <div className="relative flex flex-1 flex-row">
          <input
            id={name}
            {...register(name, validation)}
            className={cn(
              BASE_INPUT_STYLE,
              isValue && "pr-9",
              togglePassword && "pr-[60px]",
              showError && "border border-system-warning"
            )}
            disabled={disabled}
            {...inputOption}
            type={actualType}
          />

          {/* delete button */}
          {disabled ||
            (!!isValue && (
              <DeleteButton
                className="top-1/2 -translate-y-1/2"
                value={isValue}
                onDelete={() => onDelete(name)}
              />
            ))}

          {/* 비밀번호 눈 모양 버튼 */}
          {togglePassword && (
            <button
              className={cn(
                "absolute top-1/2 h-6 -translate-y-1/2 outline-none flex-center",
                isValue ? "right-9" : "right-2"
              )}
              type="button"
              tabIndex={-1}
              aria-label={show ? t("hidePassword") : t("showPassword")}
              onClick={() => setShow((prev) => !prev)}
            >
              {/* PC 디자인은 비밀번호가 가려진 상태에서 눈 뜬 아이콘을 보여 준다. */}
              <Icon
                name={show ? "EyeOff" : "EyeOpen"}
                className="text-neutral-normal-default"
                size={20}
              />
            </button>
          )}
        </div>

        {/* with Button */}
        {btnLabel && (
          // Button의 big 크기(44px)와 높이 클래스가 충돌하지 않도록 기본 스타일을 끄고 Figma 높이(48px)로 직접 맞춘다.
          <Button
            variant="outlined"
            type={btnType}
            onClick={() => btnOnClick?.(isValue)}
            disabled={disabled}
            ignoreBase
            className={cn(
              BASE_STYLES,
              VARIANT_STYLES.outlined.base,
              "h-12 w-fit flex-shrink-0 whitespace-nowrap px-5 text-body1-semibold"
            )}
            {...restBtnOption}
          >
            {btnLabel}
          </Button>
        )}
      </div>

      {/* caption: 안내할 내용이 없으면 그리지 않아 입력칸 아래 여백이 생기지 않게 한다. */}
      {hasCaption && (
        <div className="flex w-full justify-between px-1 text-caption1-regular text-layout-body-default">
          <Caption
            isSuccess={isSuccess}
            successMessage={successMessage}
            hasError={!!errors[name]}
            errorMessage={errors[name]?.message as string}
            rule={rule}
          />

          {/* text counter */}
          <Counter isLength={isValueStr.length} maxLength={maxLength} />

          {/* timer */}
          {timer && timer > 0 && (
            <time className="text-caption1-regular text-brand-normal-default">
              {String(Math.floor(timer / 60)).padStart(2, "0")}:
              {String(timer % 60).padStart(2, "0")}
            </time>
          )}
        </div>
      )}
    </div>
  );
};

export default InputText;
