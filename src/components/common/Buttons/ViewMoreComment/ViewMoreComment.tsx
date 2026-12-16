import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 댓글 목록 아래에서 남은 댓글을 더 불러오는 더보기 버튼입니다. Figma 데스크탑 버전 View More Comment를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled`, `className` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - `count`가 0 이하면 아무것도 그리지 않습니다.
 * - 글자와 아래 화살표는 초록색이며 기본·호버·누름·비활성에 따라 진하기가 바뀝니다.
 * - FI-FE의 답글 스레드용 카드형(`isThreadItem`)은 PC 시안에 없어 가져오지 않았습니다.
 *
 * @author suhyeon
 */

interface ViewMoreCommentProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 더 불러올 수 있는 댓글 수(0 이하면 렌더하지 않음) */
  count: number;
}

/**
 * @example
 * ```tsx
 * <ViewMoreComment count={remainingCount} onClick={fetchNextComments} />
 * ```
 */

const ViewMoreComment = ({ count, className, ...props }: ViewMoreCommentProps) => {
  const t = useTranslations("ViewMoreComment");
  if (count <= 0) return null;

  return (
    <button
      type="button"
      {...props}
      className={cn(
        "flex items-center justify-center gap-1 px-5 py-2 text-h3-medium",
        "text-brand-normal-default hover:text-brand-normal-hover active:text-brand-normal-pressed disabled:text-brand-normal-disabled",
        className
      )}
    >
      <span>{t("moreComments", { count })}</span>
      <Icon name="ChevronDown" size={24} />
    </button>
  );
};

export default ViewMoreComment;
