import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { cn } from "@/utils";
import { SKELETON_DARK, SKELETON_LIGHT } from "../../SKELETON_STYLE";

const BAR = cn(SKELETON_DARK, "h-3 rounded-2xl");
const DOT = cn(SKELETON_LIGHT, "size-4 shrink-0 rounded-full");
const ACTION_BUTTON_STYLE = "h-11 rounded-[10px] flex-center";

/**
 * 댓글 구역의 로딩 스켈레톤입니다. Figma `FNC-029_게시글_상세조회 로딩_PC`의 `Comments Section`을 따릅니다.
 *
 * @remarks
 * - 제목 자리 아래에 댓글 자리 5개를 24px 간격으로 쌓고, 그 아래에 댓글 입력 칸을 그대로 보여 줍니다.
 * - 입력 칸은 시안 모양만 그리고 입력과 등록은 막습니다. 게시글을 불러오면 실제 `PostCommentInput`으로 바뀝니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CommentsSkeleton />
 * ```
 */
const CommentsSkeleton = () => {
  const t = useTranslations("PostCommentInput");

  return (
    <section className="flex flex-col">
      <div className="flex h-[60px] items-center">
        <span className={cn(BAR, "w-20")} />
      </div>

      <ul className="mt-5 flex flex-col gap-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <li key={index} className="flex h-[124px] gap-4">
            <div className="flex w-[200px] shrink-0 gap-3.5">
              <span className={cn(SKELETON_DARK, "size-10 shrink-0 rounded-full")} />
              <span className={cn(BAR, "mt-3.5 w-[137px]")} />
            </div>

            <div className="flex flex-1 flex-col">
              <span className={cn(BAR, "mt-2 w-[637px]")} />
              <span className={cn(BAR, "mt-2 w-[180px]")} />
              <div className="mt-4 flex h-5 items-center gap-2">
                <span className="flex items-center gap-1">
                  <span className={DOT} />
                  <span className={cn(BAR, "w-[70px]")} />
                </span>
                <span className={cn(BAR, "w-20")} />
              </div>
              <div className="mt-2 flex h-10 items-center">
                <span className={cn(BAR, "w-[70px]")} />
                <span className={cn(DOT, "ml-1")} />
                <span className={cn(BAR, "ml-3 w-[70px]")} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-7">
        <div className="flex gap-5">
          <span className={cn(SKELETON_DARK, "size-10 shrink-0 rounded-full")} />
          <div className="h-[120px] flex-1 rounded-[10px] border border-neutral-normal-default p-3 text-body1-regular text-neutral-strong-placeholder">
            {t("placeholder")}
          </div>
        </div>
        <div className="flex justify-end gap-3.5">
          <span className={cn(ACTION_BUTTON_STYLE, "w-12 bg-fill-neutral-strong-default")}>
            <Icon name="Image" size={20} />
          </span>
          <span
            className={cn(
              ACTION_BUTTON_STYLE,
              "w-[100px] text-body1-semibold text-brand-subtle-default bg-fill-brand-normal-default"
            )}
          >
            {t("submit")}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CommentsSkeleton;
