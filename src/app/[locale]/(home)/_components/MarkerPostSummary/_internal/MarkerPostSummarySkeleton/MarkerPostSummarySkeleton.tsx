import { cn } from "@/utils";

const BLOCK = "bg-fill-neutral-strong-default skeleton-animation";

interface MarkerPostSummarySkeletonProps {
  /** 렌더링할 스켈레톤 카드 수 (default: 4) */
  count?: number;
}

/**
 * 마커 게시글 요약을 불러오는 동안 보여 주는 게시글 카드 스켈레톤입니다. `<ul>` 안에서 사용합니다.
 *
 * @remarks
 * - Figma 로딩 화면의 카드(높이 197px, 썸네일 137px, 글줄 5개)와 같은 크기로 그려, 게시글이 들어와도 목록이 덜컹거리지 않게 합니다.
 *
 * @example
 * ```tsx
 * <ul>
 *   <MarkerPostSummarySkeleton />
 * </ul>
 * ```
 */
const MarkerPostSummarySkeleton = ({ count = 4 }: MarkerPostSummarySkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        // Figma는 아래 테두리를 카드 안쪽에 그려 높이가 197px이므로, 아래 여백을 테두리 1px만큼 줄인다.
        <li
          key={index}
          className="flex gap-3 border-b border-labelsVibrant-quaternary px-10 pb-[29px] pt-[30px]"
        >
          <div className={cn(BLOCK, "size-[137px] shrink-0 rounded-[15px]")} />
          <div className="flex min-w-0 flex-1 flex-col">
            <div className={cn(BLOCK, "h-6 w-[123px] rounded")} />
            <div className={cn(BLOCK, "mt-2 h-6 w-[104px] rounded")} />
            <div className={cn(BLOCK, "mt-1 h-5 w-[104px] rounded")} />
            <div className={cn(BLOCK, "mt-2 h-5 w-full rounded")} />
            <div className={cn(BLOCK, "mt-2 h-5 w-[83px] rounded")} />
          </div>
        </li>
      ))}
    </>
  );
};

export default MarkerPostSummarySkeleton;
