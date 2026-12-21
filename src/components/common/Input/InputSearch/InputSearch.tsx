"use client";
"use no memo";

import { InputHTMLAttributes, KeyboardEvent, ReactNode, useState } from "react";
import { RegisterOptions, useFormContext, useWatch } from "react-hook-form";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";
import DeleteButton from "../_internal/DeleteButton/DeleteButton";
import { useFormInput } from "../_internal/_hooks/useFormInput";

/**
 * 검색을 위한 공통 입력 컴포넌트입니다.
 *
 * @remarks
 * - **RHF 모드**: `FormProvider` 하위에서 사용하며, `react-hook-form` 상태와 연동됩니다.
 * - **onChange 모드**: 내부 state로 값을 관리하는 독립형 컴포넌트입니다.
 * - RHF 모드일땐 `react-hook-form`의 `mode: "onChange"` 설정을 권장합니다.
 * - Figma Search v2.0 기준으로 `size`는 높이(medium 48px, large 54px), `shape`는 모서리(rounded 완전 둥근 모양, pill 10px)를 정합니다.
 * - 입력값이 있으면 오른쪽 끝에 삭제 버튼이 나타납니다.
 *
 * @author suhyeon
 */

type InputSearchSize = "medium" | "large";
type InputSearchShape = "rounded" | "pill";

interface InputSearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** 폼 상태 관리 또는 필드 식별을 위한 고유 이름 (필수) */
  name: string;
  /**
   * 컴포넌트 작동 모드 선택 (필수)
   * - `RHF`: react-hook-form 연동 모드
   * - `onChange`: 내부 state 기반 독립 모드
   */
  mode: "RHF" | "onChange";
  /** 검색칸 높이 (default: 'medium') */
  size?: InputSearchSize;
  /** 검색칸 모서리 모양. Figma 이름을 그대로 따라 rounded가 완전히 둥근 모양입니다. (default: 'rounded') */
  shape?: InputSearchShape;
  /** [RHF 전용] 유효성 검사 규칙 객체 */
  validation?: RegisterOptions;
  /** 엔터 키를 눌렀을 때 실행될 검색 핸들러 (현재 입력값을 인자로 전달) */
  onEnter?: (value: string) => void;
}

/**
 * @example
 * ```tsx
 * // 1. onChange 모드 (독립형)
 * <InputSearch
 *   name="keyword"
 *   mode="onChange"
 *   placeholder={t("searchPlaceholder")}
 *   onEnter={(value) => handleSearch(value)}
 * />
 *
 * // 2. RHF 모드 (React Hook Form 연동), large 크기와 pill 모양
 * <InputSearch
 *   name="search"
 *   mode="RHF"
 *   size="large"
 *   shape="pill"
 *   validation={{ required: t("searchRequired") }}
 *   onEnter={(value) => router.push(`/search?keyword=${value}`)}
 * />
 * ```
 */

const SIZE_STYLES: Record<InputSearchSize, string> = {
  medium: "h-12",
  large: "h-[54px]",
};

const SHAPE_STYLES: Record<InputSearchShape, string> = {
  rounded: "rounded-full",
  pill: "rounded-[10px]",
};

const INPUT_STYLE = cn(
  "h-full min-w-0 flex-1 bg-[transparent] text-body1-regular text-neutral-strong-enteredSelected caret-flatGray-600 outline-none",
  "placeholder:text-neutral-strong-placeholder hover:placeholder:text-neutral-strong-hover [&::-webkit-search-cancel-button]:hidden"
);

interface InputSearchFrameProps {
  size: InputSearchSize;
  shape: InputSearchShape;
  children: ReactNode;
}

// 돋보기, 입력칸, 삭제 버튼을 감싸는 칸. 두 모드가 같은 모양을 쓰도록 분리했다.
const InputSearchFrame = ({ size, shape, children }: InputSearchFrameProps) => (
  <div
    className={cn(
      "flex w-full items-center gap-2 px-5 bg-fill-neutral-subtle-default",
      SIZE_STYLES[size],
      SHAPE_STYLES[shape]
    )}
  >
    <Icon name="Search" size={16} className="shrink-0 text-neutral-strong-placeholder" />
    {children}
  </div>
);

// RHF 모드용 컴포넌트
const InputSearchRHF = ({
  name,
  validation,
  onEnter,
  size = "medium",
  shape = "rounded",
  ...props
}: Omit<InputSearchProps, "mode">) => {
  const { register, control } = useFormContext();
  const { onDelete } = useFormInput();
  // watch는 useForm을 부른 부모를 다시 그리는데, React Compiler가 부모의 JSX를 메모해 두면 이 컴포넌트까지 내려오지 않는다.
  // useWatch로 이 컴포넌트가 직접 값을 구독해야 입력할 때 삭제 버튼이 나타난다.
  const rhfValue = String(useWatch({ control, name }) ?? "");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    onEnter?.(rhfValue);
  };

  return (
    <InputSearchFrame size={size} shape={shape}>
      <input
        id={name}
        type="search"
        {...register(name, validation)}
        {...props}
        className={INPUT_STYLE}
        onKeyDown={handleKeyDown}
      />

      <DeleteButton value={rhfValue} onDelete={() => onDelete(name)} />
    </InputSearchFrame>
  );
};

// onChange 모드용 컴포넌트
const InputSearchOnChange = ({
  name,
  onEnter,
  defaultValue,
  size = "medium",
  shape = "rounded",
  ...props
}: Omit<InputSearchProps, "mode" | "validation">) => {
  const [innerValue, setInnerValue] = useState(defaultValue ? String(defaultValue) : "");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    onEnter?.(innerValue);
  };

  return (
    <InputSearchFrame size={size} shape={shape}>
      <input
        id={name}
        name={name}
        type="search"
        value={innerValue}
        onChange={(e) => setInnerValue(e.target.value)}
        {...props}
        className={INPUT_STYLE}
        onKeyDown={handleKeyDown}
      />

      <DeleteButton value={innerValue} onDelete={() => setInnerValue("")} />
    </InputSearchFrame>
  );
};

// 메인 컴포넌트
const InputSearch = ({ mode, ...props }: InputSearchProps) => {
  return mode === "RHF" ? <InputSearchRHF {...props} /> : <InputSearchOnChange {...props} />;
};

export default InputSearch;
