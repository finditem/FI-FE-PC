import { cn } from "@/utils";

const BLOCK = "bg-fill-neutral-strong-default skeleton-animation";

const SKELETON_KEYS = ["first", "second"];

/**
 * 후기 목록을 불러오는 동안 후기 개수와 카드 두 장 자리에 그리는 스켈레톤입니다. Figma 로딩 화면(22595:182801)을 따릅니다.
 *
 * @remarks
 * - `ReviewCard`와 같은 여백과 높이(208px)로 그려, 후기가 들어와도 목록이 움직이지 않습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * {isLoading && <ReviewListSkeleton />}
 * ```
 */
const ReviewListSkeleton = () => (
  <div aria-hidden="true">
    <div className="px-5 pb-3 pt-6">
      <div className={cn(BLOCK, "h-6 w-[52px] rounded")} />
    </div>
    <div className="flex flex-col gap-5">
      {SKELETON_KEYS.map((key) => (
        <div
          key={key}
          className="flex flex-col gap-3 rounded-2xl border-[0.5px] border-labelsVibrant-quaternary px-[19.5px] py-[29.5px] shadow-[0_0_12px_rgba(0,0,0,0.04)] bg-fill-neutral-normal-default"
        >
          <div className="flex items-center gap-2">
            <div className={cn(BLOCK, "size-[60px] rounded-full")} />
            <div className="flex flex-col gap-1">
              <div className={cn(BLOCK, "h-6 w-[69px] rounded")} />
              <div className={cn(BLOCK, "h-5 w-[138px] rounded")} />
            </div>
          </div>
          <div className={cn(BLOCK, "h-10 w-[596px] rounded")} />
          <div className="flex gap-1">
            <div className={cn(BLOCK, "h-6 w-[183px] rounded-full")} />
            <div className={cn(BLOCK, "h-6 w-[30px] rounded-full")} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ReviewListSkeleton;
