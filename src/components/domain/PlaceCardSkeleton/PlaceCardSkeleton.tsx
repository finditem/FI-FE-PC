import { cn } from "@/utils";

const BLOCK = "bg-fill-neutral-strong-default skeleton-animation";

interface PlaceCardSkeletonProps {
  /** 렌더링할 스켈레톤 카드 수 (default: 3) */
  count?: number;
  /** 이름 아래 주소 줄을 그릴지 여부 (default: true) */
  showAddress?: boolean;
}

/**
 * 장소를 불러오는 동안 보여 주는 장소 카드 스켈레톤입니다. `<ul>` 안에서 사용합니다.
 *
 * @remarks
 * - `PlaceCard`와 같은 너비(216px)와 썸네일 높이(196px)에 Figma 로딩 화면의 글줄 3개를 그립니다.
 *
 * @example
 * ```tsx
 * <ul className="flex gap-5">
 *   <PlaceCardSkeleton />
 * </ul>
 * ```
 */
const PlaceCardSkeleton = ({ count = 3, showAddress = true }: PlaceCardSkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <li key={index} className="flex w-[216px] shrink-0 flex-col gap-4">
          <div className={cn(BLOCK, "h-[196px] w-full rounded-[10px]")} />
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <div className={cn(BLOCK, "h-[25px] w-[153px] rounded")} />
              {showAddress && <div className={cn(BLOCK, "h-4 w-[153px] rounded")} />}
            </div>
            <div className={cn(BLOCK, "h-5 w-full rounded")} />
          </div>
        </li>
      ))}
    </>
  );
};

export default PlaceCardSkeleton;
