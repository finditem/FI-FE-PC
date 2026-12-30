"use client";
"use no memo";

import { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, useId, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { RegisterOptions, useFormContext } from "react-hook-form";
import DeleteButton from "../_internal/DeleteButton/DeleteButton";
import Label from "../_internal/Label/Label";
import Caption from "../_internal/Caption/Caption";
import Counter from "../_internal/Counter/Counter";
import { useFormInput } from "../_internal/_hooks/useFormInput";
import Button from "../../Buttons/Button/Button";
import Icon from "../../Icon/Icon";

/**
 * 일반 텍스트, 비밀번호, 단위 표시 입력 및 버튼 결합이 가능한 input 공통 컴포넌트입니다.
 *
 * @remarks
 * - `react-hook-form`의 `FormProvider` 하위에서 사용해야 합니다.
 * - 실시간 검증을 위해 `mode: "onChange"` 설정 및 "use no memo"가 필요할 수 있습니다.
 * - `size`는 입력칸과 결합 버튼의 높이를 함께 바꿉니다. 라벨과 안내 문구 크기는 두 크기가 같습니다.
 * - 비활성화되면 삭제 버튼과 비밀번호 보기 버튼을 숨깁니다.
 * - 오류가 있으면 `aria-invalid`를 붙이고, 입력칸 아래 안내 문구를 `aria-describedby`로 연결합니다.
 *
 * @author suhyeon
 */

type InputTextSize = "big" | "medium";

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
  /** 필드 상단에 표시될 라벨. 넘기지 않으면 `inputOption`의 `aria-label`이나 `aria-labelledby`로 이름을 지정해야 합니다. */
  label?: string;
  /** 라벨 글꼴 클래스. 화면마다 라벨 크기가 달라 바꿀 수 있게 둡니다. (default: 'text-body2-medium') */
  labelStyle?: string;
  /** 입력칸과 결합 버튼 크기. big은 48px, medium은 40px 높이입니다. (default: 'big') */
  size?: InputTextSize;
  /** 입력칸 오른쪽 끝에 붙는 단위 문구(%, 원 등). 화면마다 달라 번역된 문자열로 넘깁니다. */
  unit?: string;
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
 *
 * // 4. 단위 표시와 medium 크기
 * <InputText
 *   inputOption={{ name: "rate", inputMode: "numeric" }}
 *   label={t("rateLabel")}
 *   unit="%"
 *   size="medium"
 * />
 * ```
 */

/** 입력칸 높이. 결합 버튼은 같은 이름의 `Button` size를 써서 높이를 맞춘다. */
const FIELD_HEIGHT: Record<InputTextSize, string> = {
  big: "h-12",
  medium: "h-10",
};

// 배경과 경고 테두리는 입력칸을 감싼 칸에 그리고, input은 투명하게 두어 삭제·보기 버튼과 단위가 칸 안에 나란히 놓이게 한다.
const BASE_FIELD_STYLE =
  "flex min-w-0 flex-1 items-center gap-1 rounded-[10px] bg-fill-neutral-strong-default px-2";

const BASE_INPUT_STYLE = cn(
  "h-full w-full min-w-0 flex-1 bg-[transparent] text-body1-regular text-neutral-strong-enteredSelected outline-none",
  "placeholder:text-neutral-strong-placeholder hover:text-neutral-strong-hover focus:text-neutral-strong-focused",
  "disabled:cursor-not-allowed disabled:text-neutral-strong-disabled autofill:text-neutral-strong-default",
  "autofill:shadow-[inset_0_0_0px_1000px_#f5f5f5] autofill:disabled:shadow-[inset_0_0_0px_1000px_#e4e4e4]"
);

const InputText = ({
  inputOption = { name: "" },
  label,
  labelStyle,
  size = "big",
  unit,
  btnOption = {},
  caption = {},
}: InputTextProps) => {
  const t = useTranslations("InputText");
  const captionId = useId();
  // validation은 react-hook-form에만 넘기고 input 속성으로는 내려보내지 않는다.
  const { name, type = "text", validation, disabled, ...restInputOption } = inputOption;
  const { btnType = "button", btnOnClick, btnLabel, ...restBtnOption } = btnOption;
  const { isSuccess, successMessage, rule, timer } = caption;

  const {
    register,
    watch,
    formState: { errors, touchedFields, dirtyFields },
  } = useFormContext();

  const { onDelete } = useFormInput();

  // valueAsNumber 등으로 값이 숫자일 수 있어 문자열로 바꾼 뒤 다룬다.
  const rawValue = String(watch(name) ?? "");
  const isValue = rawValue.trim();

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
      {/* label: 없으면 그리지 않아 입력칸 위에 빈 간격이 생기지 않게 한다. */}
      {label && (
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
      )}

      <div className="flex w-full flex-row gap-2">
        <div
          className={cn(
            BASE_FIELD_STYLE,
            FIELD_HEIGHT[size],
            disabled && "bg-fill-neutral-strong-disabled",
            // Figma 경고 테두리는 칸 안쪽에 그려지므로 inset ring으로 그려 글자 위치가 밀리지 않게 한다.
            showError && "ring-1 ring-inset ring-system-warning"
          )}
        >
          <input
            id={name}
            {...register(name, validation)}
            className={BASE_INPUT_STYLE}
            disabled={disabled}
            aria-invalid={showError || undefined}
            aria-describedby={hasCaption ? captionId : undefined}
            {...restInputOption}
            type={actualType}
          />

          {/* 비밀번호 눈 모양 버튼 */}
          {togglePassword && !disabled && (
            <button
              className="h-6 shrink-0 outline-none flex-center"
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

          {/* delete button */}
          {!disabled && !!isValue && (
            <DeleteButton value={isValue} onDelete={() => onDelete(name)} />
          )}

          {/* unit: Figma에서 단위 앞에는 간격이 없어 칸의 gap만큼 당긴다. */}
          {unit && (
            <span
              className={cn(
                "-ml-1 shrink-0 text-body1-regular",
                disabled
                  ? "text-neutral-strong-disabled"
                  : isValue
                    ? "text-neutral-strong-enteredSelected"
                    : "text-neutral-strong-default"
              )}
            >
              {unit}
            </span>
          )}
        </div>

        {/* with Button */}
        {btnLabel && (
          <Button
            variant="outlined"
            size={size}
            type={btnType}
            onClick={() => btnOnClick?.(isValue)}
            disabled={disabled}
            className="w-fit whitespace-nowrap"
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
            id={captionId}
            isSuccess={isSuccess}
            successMessage={successMessage}
            hasError={!!errors[name]}
            errorMessage={errors[name]?.message as string}
            rule={rule}
          />

          {/* text counter: 입력 제한(maxLength)과 같은 기준으로 공백까지 센다. */}
          <Counter isLength={rawValue.length} maxLength={maxLength} />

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
