"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../Icon/Icon";

/**
 * 모서리가 완전히 둥근 칸 오른쪽에 원형 검색 버튼이 붙은 검색바 공통 컴포넌트입니다.
 *
 * @remarks
 * - 입력값은 컴포넌트 안에서 관리하며, Enter 또는 검색 버튼을 누르면 앞뒤 공백을 뺀 값으로 `onSearch`를 호출합니다.
 * - 포커스 중에는 테두리와 검색 버튼이 진한 초록색으로 바뀌고, 입력값이 있으면 검색 버튼 왼쪽에 전체 삭제 버튼이 나타납니다.
 * - 화면에 보이는 문구가 쓰는 곳마다 달라 `placeholder`와 `label`은 번역된 문자열로 넘깁니다.
 *
 * @author suhyeon
 */

interface SearchBarProps {
  /** 입력칸 안내 문구 */
  placeholder?: string;
  /** 스크린 리더에 읽힐 입력칸 이름 */
  label: string;
  /** 처음 채워 둘 입력값 (default: '') */
  defaultValue?: string;
  /** 검색 실행 시 호출되며 앞뒤 공백을 뺀 입력값을 전달받습니다. */
  onSearch?: (value: string) => void;
  /** 비활성화 여부. 입력과 검색, 삭제가 모두 막힙니다. */
  disabled?: boolean;
  /** 바깥 칸에 덧붙일 클래스. 너비 조정 등에 씁니다. (default 너비: 450px) */
  className?: string;
}

/**
 * @example
 * ```tsx
 * const t = useTranslations("Header");
 *
 * <SearchBar
 *   label={t("searchLabel")}
 *   placeholder={t("searchPlaceholder")}
 *   onSearch={(keyword) => router.push(`/search?keyword=${keyword}`)}
 * />
 * ```
 */
const SearchBar = ({
  placeholder,
  label,
  defaultValue = "",
  onSearch,
  disabled,
  className,
}: SearchBarProps) => {
  const t = useTranslations("SearchBar");
  const [value, setValue] = useState(defaultValue);
  const hasValue = !!value.trim();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (disabled) return;
    onSearch?.(value.trim());
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "group flex h-[54px] w-[450px] items-center gap-2 rounded-full border border-labelsVibrant-quaternary bg-white pl-6 pr-1.5",
        // TODO(수현): Figma Effect 스타일 shadow2 값을 그대로 옮겼다. 그림자 토큰을 추가하면 토큰 클래스로 교체한다.
        "focus-within:border-fg-brand-strong-default focus-within:shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)]",
        hasValue && "shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)]",
        disabled && "bg-fill-neutralInversed-normal-default",
        className
      )}
    >
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        className="min-w-0 flex-1 bg-[transparent] text-h3-medium text-layout-header-default caret-labelsVibrant-primary outline-none placeholder:text-labelsVibrant-tertiary disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden"
      />

      {hasValue && !disabled && (
        <button
          type="button"
          aria-label={t("clearAriaLabel")}
          onClick={() => setValue("")}
          className="size-6 shrink-0 outline-none flex-center"
        >
          <Icon name="XCircleFilled" size={20} />
        </button>
      )}

      <button
        type="submit"
        aria-label={t("submitAriaLabel")}
        disabled={disabled}
        className={cn(
          "size-[42px] shrink-0 rounded-full bg-fill-brand-normal-default flex-center",
          "disabled:bg-fill-neutral-strong-disabled group-focus-within:bg-fill-brand-strong-default",
          hasValue && "bg-fill-brand-strong-default"
        )}
      >
        <Icon name="HomeSearch" size={20} className="text-white" />
      </button>
    </form>
  );
};

export default SearchBar;
