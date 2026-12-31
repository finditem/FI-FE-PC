import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

const BLOCK = "bg-labelsVibrant-quaternary skeleton-animation";
const REPLY_BUTTON_BLOCK = cn(BLOCK, "h-5 w-16 rounded");
const ACTION_BUTTON_STYLE = "h-11 rounded-[10px] flex-center";

/**
 * 공지사항 상세 스켈레톤의 댓글 자리입니다. 댓글 두 개와 더 보기 버튼 자리, 댓글 입력 칸 모양을 그립니다.
 *
 * @remarks
 * - 시안에서 입력 칸은 회색 상자가 아니라 실제 모양 그대로라, 누를 수 없는 그림으로만 그립니다.
 * - 구분선이 부모의 좌우 여백 20px까지 닿도록 바깥으로 넓힙니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeCommentSkeleton />
 * ```
 */
const NoticeCommentSkeleton = () => {
  const t = useTranslations("NoticeCommentInput");

  return (
    <>
      <div className={cn(BLOCK, "mt-16 h-6 w-16 rounded")} />

      <div className="-mx-5 mt-8 border-t border-divider-default px-5 pb-[26px] pt-[53px]">
        <div className="flex flex-col gap-4">
          {[1, 2].map((item) => (
            <div key={item} className="relative h-[164px] w-[350px] pt-2">
              <div className="flex gap-3.5">
                <div className={cn(BLOCK, "mt-0.5 size-10 rounded-full")} />
                <div className="flex flex-col gap-2">
                  <div className={cn(BLOCK, "h-5 w-16 rounded")} />
                  <div className={cn(BLOCK, "h-4 w-[92px] rounded")} />
                </div>
              </div>
              <Icon
                name="DetailMenu"
                size={20}
                className="absolute right-0 top-2 text-neutral-normal-default"
              />
              <div className={cn(BLOCK, "mt-3 h-4 w-[291px] rounded")} />
              <div className="mt-3.5 flex gap-[9px]">
                <div className={cn(BLOCK, "size-4 rounded-full")} />
                <div className={cn(BLOCK, "h-4 w-8 rounded")} />
              </div>
              <div className="mt-[18px] flex gap-3">
                <div className={REPLY_BUTTON_BLOCK} />
                <div className={REPLY_BUTTON_BLOCK} />
              </div>
            </div>
          ))}
        </div>
        <div className={cn(BLOCK, "ml-[470px] mt-8 h-[30px] w-[132px] rounded")} />
      </div>

      <div className="-mx-5 border-t border-flatGray-50 pt-[41px]">
        <div className="flex gap-5">
          <div className={cn(BLOCK, "size-10 shrink-0 rounded-full")} />
          <div className="h-[120px] flex-1 rounded-[10px] border border-neutral-normal-default p-3 text-body1-regular text-neutral-strong-placeholder">
            {t("placeholder")}
          </div>
        </div>
        <div className="mt-7 flex justify-end gap-3.5">
          <div className={cn(ACTION_BUTTON_STYLE, "w-12 bg-fill-neutral-strong-default")}>
            <Icon name="Image" size={20} className="text-neutral-normal-default" />
          </div>
          <div
            className={cn(
              ACTION_BUTTON_STYLE,
              "w-[100px] text-body1-semibold text-brand-subtle-default bg-fill-brand-normal-default"
            )}
          >
            {t("submit")}
          </div>
        </div>
      </div>
    </>
  );
};

export default NoticeCommentSkeleton;
