import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { GUIDE_BOX_STYLE, SUMMARY_CARD_STYLE } from "../../_constants/TEMPERATURE";

/** 흰 바탕 위의 블록 */
const BLOCK = "rounded bg-fill-neutral-strong-default skeleton-animation";
/** 회색 상자 위의 블록. 바탕보다 진해야 보인다. */
const DARK_BLOCK = "bg-layout_3depth skeleton-animation";

const RULE_COUNT = 4;

/**
 * 찾길 온도를 불러오는 동안 보여 주는 스켈레톤입니다. Figma `FNC-042_후기_찾길온도_스켈레톤_PC`(22395:163812)를 따릅니다.
 *
 * @remarks
 * - 제목은 `layout.tsx`가 그리므로 카드와 온도 구성 표만 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <TemperatureSkeleton />
 * ```
 */
const TemperatureSkeleton = () => {
  const t = useTranslations("MyPageTemperatureSkeleton");

  return (
    <div role="status" aria-label={t("loadingLabel")} className="flex flex-col gap-12">
      <div className={cn(SUMMARY_CARD_STYLE, "flex h-[212px] justify-between")}>
        <div className="flex w-[473px] flex-col gap-2">
          <div className={cn(BLOCK, "h-5 w-[79px]")} />
          <div className={cn(BLOCK, "h-[46px] w-[102px]")} />
          <div className={cn(BLOCK, "h-5 w-[219px]")} />
          <div className={cn(BLOCK, "h-5 w-full")} />
          <div className="flex h-3.5">
            <div className={cn(BLOCK, "w-5")} />
            <div className={cn(BLOCK, "ml-[82px] w-[62px]")} />
            <div className={cn(BLOCK, "ml-auto w-7")} />
          </div>
        </div>
        <div className="skeleton-animation -mr-[7.5px] size-[102px] self-center rounded-full bg-fill-neutral-strong-default" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <div className={cn(BLOCK, "h-[22px] w-[92px]")} />
          <div className={cn(BLOCK, "h-5 w-[563px]")} />
        </div>
        <div className={GUIDE_BOX_STYLE}>
          <div className="flex items-center justify-between pr-[30px]">
            <div className={cn(DARK_BLOCK, "h-6 w-[60px] rounded")} />
            <div className={cn(DARK_BLOCK, "h-5 w-[60px] rounded")} />
          </div>
          <div>
            {Array.from({ length: RULE_COUNT }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-4 border-b border-divider-default pb-[15px] pr-[30px] pt-2 first:pt-0"
              >
                <div className={cn(DARK_BLOCK, "size-10 rounded-[10px]")} />
                <div className="flex flex-col gap-1">
                  <div className={cn(DARK_BLOCK, "h-5 w-[60px] rounded")} />
                  <div className={cn(DARK_BLOCK, "h-4 w-32 rounded")} />
                </div>
                <div className={cn(DARK_BLOCK, "ml-auto h-5 w-[60px] rounded")} />
              </div>
            ))}
          </div>
          <div className={cn(DARK_BLOCK, "h-4 w-[347px] rounded")} />
        </div>
      </div>
    </div>
  );
};

export default TemperatureSkeleton;
