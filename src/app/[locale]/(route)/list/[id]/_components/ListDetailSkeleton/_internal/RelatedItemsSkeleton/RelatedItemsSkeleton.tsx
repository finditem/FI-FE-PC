import { cn } from "@/utils";
import { SKELETON_LIGHT } from "../../SKELETON_STYLE";

const BAR = cn(SKELETON_LIGHT, "h-3 rounded-2xl");

/**
 * 비슷한 분실물 구역의 로딩 스켈레톤입니다. Figma `FNC-029_게시글_상세조회 로딩_PC`의 `Related Items Section`을 따릅니다.
 *
 * @remarks
 * - 제목 자리 아래에 170x218px 카드 7개를 16px 간격으로 늘어놓고, 오른쪽으로 넘치는 카드는 시안처럼 잘라 보여 줍니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <RelatedItemsSkeleton />
 * ```
 */
const RelatedItemsSkeleton = () => (
  <section className="flex flex-col">
    <div className="flex h-10 items-center">
      <span className={cn(BAR, "w-[108px]")} />
    </div>

    <ul className="mt-3 flex gap-4 overflow-hidden">
      {Array.from({ length: 7 }).map((_, index) => (
        <li key={index} className="flex h-[218px] w-[170px] shrink-0 flex-col">
          <span className={cn(SKELETON_LIGHT, "h-[127px] rounded-md")} />
          <span className="mt-2 flex h-4 items-center gap-1.5">
            <span className={cn(BAR, "w-[41px]")} />
            <span className={cn(BAR, "w-[41px]")} />
          </span>
          <span className="mt-2 flex h-[19px] items-center">
            <span className={cn(BAR, "w-full")} />
          </span>
          <span className="mt-2 flex h-4 items-center gap-1">
            <span className={cn(SKELETON_LIGHT, "size-4 rounded-full")} />
            <span className={cn(BAR, "w-[67px]")} />
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default RelatedItemsSkeleton;
