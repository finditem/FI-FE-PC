import { cn } from "@/utils";
import NoticeCommentSkeleton from "./_internal/NoticeCommentSkeleton/NoticeCommentSkeleton";

const BLOCK = "bg-labelsVibrant-quaternary skeleton-animation";
const TEXT_LINES = ["w-[343px]", "w-[343px]", "w-[343px]", "w-[286px]"];
const COUNT_BLOCKS = ["w-4 rounded-full", "w-8 rounded", "w-4 rounded-full", "w-8 rounded"];

/**
 * 공지사항 상세를 불러오는 동안, 그리고 불러오지 못했을 때 보여 주는 스켈레톤입니다. Figma 공지사항 로딩(22191:81225)과 실패(22191:80078)를 따릅니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeDetailSkeleton />
 * ```
 */
const NoticeDetailSkeleton = () => (
  <div aria-hidden={true} className="mx-auto w-[1140px] px-5 py-[70px]">
    <div className={cn(BLOCK, "h-[21px] w-[39px] rounded-full")} />
    <div className={cn(BLOCK, "mt-3 h-6 w-[343px] rounded")} />
    <div className="mt-1.5 flex gap-2">
      <div className={cn(BLOCK, "h-4 w-20 rounded")} />
      <div className={cn(BLOCK, "h-4 w-16 rounded")} />
    </div>
    <div className="mt-[26px] flex flex-col gap-3">
      {TEXT_LINES.map((width, index) => (
        <div key={index} className={cn(BLOCK, "h-4 rounded", width)} />
      ))}
    </div>
    <div className="mt-3.5 flex gap-[9px]">
      {COUNT_BLOCKS.map((size, index) => (
        <div key={index} className={cn(BLOCK, "h-4", size)} />
      ))}
    </div>
    <NoticeCommentSkeleton />
  </div>
);

export default NoticeDetailSkeleton;
