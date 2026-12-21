import { ButtonHTMLAttributes } from "react";
import Image from "next/image";
import { cn } from "@/utils";

/**
 * 이미지 썸네일 하나를 선택·해제하고 선택 순서를 표시하는 버튼입니다. Figma 데스크탑 버전 Image Select Button을 따릅니다.
 *
 * @remarks
 * - 썸네일 하나만 그립니다. 이미지 목록, 첨부, 선택 순서 계산은 사용하는 화면에서 관리합니다.
 * - 선택되면 초록 테두리와 오른쪽 위 초록 원 안에 `order`가 보이고, 선택 전에는 빈 원만 보입니다.
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있으며, `aria-pressed`로 선택 상태를 노출합니다.
 *
 * @author suhyeon
 */

interface ImageSelectButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 썸네일 이미지 주소 */
  src: string;
  /** 썸네일 대체 텍스트. 버튼의 접근성 이름으로도 쓰입니다. */
  alt: string;
  /** 선택 여부 */
  isSelected: boolean;
  /** 선택 순서(1부터). 선택된 경우에만 원 안에 표시합니다. */
  order?: number;
}

/**
 * @example
 * ```tsx
 * <ImageSelectButton
 *   src={url}
 *   alt="첫 번째 첨부 이미지"
 *   isSelected={selected !== undefined}
 *   order={selected?.order}
 *   onClick={() => toggleImage(index)}
 * />
 * ```
 */

const ImageSelectButton = ({
  src,
  alt,
  isSelected,
  order,
  className,
  ...props
}: ImageSelectButtonProps) => {
  return (
    <button
      type="button"
      {...props}
      aria-pressed={isSelected}
      className={cn(
        "relative size-[110px] shrink-0 overflow-hidden rounded-[6px] bg-fill-neutral-strong-default",
        className
      )}
    >
      <Image src={src} alt={alt} fill sizes="110px" className="object-cover" />

      {/* Figma 테두리는 이미지 위 안쪽에 그려지므로 이미지를 줄이지 않도록 겹쳐 그린다. */}
      {isSelected && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[6px] border-2 border-brand-normal-default"
        />
      )}

      <span
        aria-hidden="true"
        className={cn(
          "absolute right-1.5 top-1.5 size-5 rounded-full text-caption1-semibold flex-center",
          isSelected
            ? "bg-flatGreen-500 text-white"
            : "border-[1.5px] border-brand-normal-enteredSelected bg-flatGreen-0"
        )}
      >
        {isSelected && order}
      </span>
    </button>
  );
};

export default ImageSelectButton;
