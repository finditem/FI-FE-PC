import { cn } from "@/utils";

const BLOCK = "bg-fill-neutral-strong-default skeleton-animation";

interface HomeItemCardSkeletonProps {
  /** 렌더링할 스켈레톤 카드 수 (default: 6) */
  count?: number;
}

/**
 * 동네 분실물을 불러오는 동안 보여 주는 게시글 카드 스켈레톤입니다. `<ul>` 안에서 사용합니다.
 *
 * @remarks
 * - `HomeItemCard`와 같은 카드 틀(높이 218px, 썸네일 132px)에 Figma 로딩 화면의 글줄 3개를 그려, 게시글이 들어와도 목록이 덜컹거리지 않게 합니다.
 *
 * @example
 * ```tsx
 * <ul className="grid grid-cols-3">
 *   <HomeItemCardSkeleton />
 * </ul>
 * ```
 */
const HomeItemCardSkeleton = ({ count = 6 }: HomeItemCardSkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <li
          key={index}
          className="flex h-[218px] w-full flex-col drop-shadow-[0_0_6px_rgba(0,0,0,0.04)]"
        >
          <div
            className={cn(
              BLOCK,
              "h-[132px] w-full rounded-t-[16.38px] border-x-[0.5px] border-t-[0.5px] border-divider-default"
            )}
          />
          <div className="flex h-[86px] w-full flex-col justify-center gap-2 rounded-b-[16.38px] border-x-[0.5px] border-b-[0.5px] border-divider-default bg-white px-3">
            <div className="flex gap-1">
              <div className={cn(BLOCK, "h-5 w-[47px] rounded")} />
              <div className={cn(BLOCK, "h-5 w-14 rounded")} />
            </div>
            <div className={cn(BLOCK, "h-5 w-[88px] rounded")} />
            <div className={cn(BLOCK, "-mt-0.5 h-4 w-[88px] rounded")} />
          </div>
        </li>
      ))}
    </>
  );
};

export default HomeItemCardSkeleton;
