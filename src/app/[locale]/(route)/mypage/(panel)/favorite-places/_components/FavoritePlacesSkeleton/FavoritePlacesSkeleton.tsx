import { useTranslations } from "next-intl";
import { PlaceCardSkeleton } from "@/components";
import { PLACE_FILTER_OPTIONS } from "@/constants/PLACE_FILTER_OPTIONS";
import { cn } from "@/utils";

const BLOCK = "bg-fill-neutral-strong-default skeleton-animation";

/**
 * 찜한 장소를 불러오는 동안 보여 주는 스켈레톤입니다. Figma `22564:189404`를 따릅니다.
 *
 * @remarks
 * - 제목은 `layout.tsx`가 그리므로 칩, 개수 문구, 카드만 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <FavoritePlacesSkeleton />
 * ```
 */
const FavoritePlacesSkeleton = () => {
  const t = useTranslations("MyPageFavoritePlacesSkeleton");

  return (
    <div role="status" aria-label={t("loadingLabel")} className="flex flex-col gap-2">
      <div className="flex gap-2">
        {PLACE_FILTER_OPTIONS.map((option) => (
          <div key={option} className={cn(BLOCK, "h-9 w-[68px] rounded-full")} />
        ))}
      </div>
      <div>
        <div className="flex h-[45px] items-center">
          <div className={cn(BLOCK, "h-4 w-[104px] rounded")} />
        </div>
        <ul className="flex flex-wrap gap-8">
          <PlaceCardSkeleton count={4} showAddress={false} />
        </ul>
      </div>
    </div>
  );
};

export default FavoritePlacesSkeleton;
