import { cn } from "@/utils";
import { CHIP_KEYWORD_STYLE, CHIP_SIZE_STYLE, CHIP_TYPE_STYLE } from "./ChipTypes";
import type { ChipProps } from "./ChipTypes";

/**
 * 게시글의 상태나 카테고리를 보여 주는 작은 원형 칩입니다. Figma Information 섹션의 Badge 컴포넌트를 따릅니다.
 *
 * @remarks
 * - `type`에 따라 배경색과 글자색이 달라지며, 색 종류는 `ChipType` 주석에 정리되어 있습니다.
 * - `size`는 Large(높이 28px), Medium(높이 24px), Small(높이 22px) 세 가지입니다. Large는 게시글 상세처럼 글자 14px 칩이 필요한 화면에서 씁니다.
 * - `keyword`는 흰 배경에 테두리가 있는 높이 32px 칩으로, `size`를 무시합니다.
 * - 클릭 동작이 없는 표시용 요소라 `span`으로 그립니다. 버튼이 필요하면 감싸는 쪽에서 처리합니다.
 *
 * @author suhyeon
 */

/**
 * @example
 * ```tsx
 * <Chip label="찾는중" type="brandSubtle" />
 * <Chip label="분실" type="brandSubtle" size="large" />
 * <Chip label="분실" type="lost" size="small" />
 * <Chip label="전자기기" type="neutralStrong" />
 * <Chip label="지갑" type="keyword" />
 * ```
 */

const Chip = ({ label, type = "brandSubtle", size = "medium", className }: ChipProps) => {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full",
        type === "keyword" ? CHIP_KEYWORD_STYLE : CHIP_SIZE_STYLE[size],
        CHIP_TYPE_STYLE[type],
        className
      )}
    >
      {label}
    </span>
  );
};

export default Chip;
