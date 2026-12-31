import { cn } from "@/utils";

const BLOCK = "bg-labelsVibrant-quaternary skeleton-animation";
const COUNT_BLOCKS = ["w-4 rounded-full", "w-8 rounded", "w-4 rounded-full", "w-8 rounded"];

/**
 * 공지사항 목록을 불러오는 동안 보여 주는 스켈레톤 네 줄입니다. Figma 공지사항 목록 로딩(21999:75388)을 따릅니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeListSkeleton />
 * ```
 */
const NoticeListSkeleton = () => (
  <div aria-hidden={true}>
    {Array.from({ length: 4 }, (_, row) => (
      <div
        key={row}
        className="flex h-[150px] items-center justify-between border-b border-divider-default px-5 last:border-b-0"
      >
        <div>
          <div className={cn(BLOCK, "h-6 w-[225px] rounded")} />
          <div className={cn(BLOCK, "mt-[5px] h-4 w-[117px] rounded")} />
          <div className="mt-3 flex gap-[9px]">
            {COUNT_BLOCKS.map((size, index) => (
              <div key={index} className={cn(BLOCK, "h-4", size)} />
            ))}
          </div>
        </div>
        <div className={cn(BLOCK, "size-[90px] rounded-[10px]")} />
      </div>
    ))}
  </div>
);

export default NoticeListSkeleton;
