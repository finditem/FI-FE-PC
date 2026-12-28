/**
 * 칩 색 종류입니다. Figma Information 섹션 Badge 컴포넌트의 상태를 따릅니다.
 *
 * - `brandSubtle`: 진행중(발견, 찾는중)
 * - `lost`: 진행중(분실)
 * - `foundItem`: 진행중(경찰청 보관중)
 * - `toast`: 완료(찾았어요, 되찾음)
 * - `brandNormal`: 완료(브랜드 색)
 * - `neutralStrong`: 보류, 카테고리
 * - `neutralDisabled`: 완료된 게시글의 카테고리
 * - `keyword`: 키워드. Medium 크기만 있고 테두리가 있습니다.
 */
export type ChipType =
  | "brandSubtle"
  | "lost"
  | "foundItem"
  | "toast"
  | "brandNormal"
  | "neutralStrong"
  | "neutralDisabled"
  | "keyword";

export type ChipSize = "large" | "medium" | "small";

export interface ChipProps {
  /** 칩에 표시할 텍스트 */
  label: string;
  /** 칩 색 종류 (default: "brandSubtle") */
  type?: ChipType;
  /** 칩 크기. `keyword`는 크기와 관계없이 Medium 키워드 칩으로 그립니다. (default: "medium") */
  size?: ChipSize;
  /** 추가 클래스 */
  className?: string;
}

// TODO(수현): 확인 필요 - Figma `Accents/Red`(#ff383c)는 토큰 파일에 `accents.red`로 있지만 Tailwind 설정에 연결되지 않아
// `text-accents-red` 클래스가 생성되지 않는다. 대응하는 글자색(fg) 토큰도 없어 값을 그대로 쓴다.
export const CHIP_TYPE_STYLE: Record<ChipType, string> = {
  brandSubtle: "bg-fill-brand-subtle-default text-brand-strong-default",
  lost: "bg-fill-accent-lostBtn text-[#ff383c]",
  foundItem: "bg-fill-accent-foundItem text-accent-foundItem",
  toast: "bg-toast text-white",
  brandNormal: "bg-fill-brand-normal-default text-white",
  neutralStrong: "bg-fill-neutral-strong-default text-neutral-strong-default",
  neutralDisabled: "bg-fill-neutral-strong-disabled text-neutral-strong-default",
  keyword: "border border-flatGray-50 bg-fill-neutral-normal-default text-neutral-strong-default",
};

// TODO(수현): 확인 필요 - Small 글꼴(11px/600/14px)은 대응하는 타이포 토큰(caption1.5-semibold 등)이 없어 값을 그대로 쓴다.
export const CHIP_SIZE_STYLE: Record<ChipSize, string> = {
  large: "h-7 px-3 text-body2-semibold",
  medium: "h-6 px-3 text-caption1-semibold",
  small: "h-[22px] px-2.5 text-[11px] font-semibold leading-[14px]",
};

export const CHIP_KEYWORD_STYLE = "h-8 px-3 text-caption1-semibold";
