"use client";

import { ReactNode, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 댓글 하단에서 답글 목록 펼침과 답글 작성 진입을 한 줄에 두는 컨트롤입니다. Figma 데스크탑 버전 View More Reply를 따릅니다.
 *
 * @remarks
 * - 첫 버튼은 펼침 상태를 토글하고, 펼쳤을 때만 `replyComponent`를 아래에 그립니다. 답글 조회 API는 부모에서 `replyComponent`와 상위 상태로 연결합니다.
 * - 펼침 상태는 기본으로 내부에서 관리합니다. 답글을 등록한 뒤 목록을 펼치는 것처럼 부모가 열어야 하면 `isOpen`과 `onOpenChange`를 함께 넘겨 제어합니다.
 * - 첫 버튼은 닫혀 있으면 검정 글자와 아래 화살표, 열리면 초록 글자와 위 화살표입니다. Figma 게시글 상세 시안(`FNC-029_게시글_상세조회_PC`)을 따릅니다.
 * - 둘째 버튼 문구는 항상 `답글 작성`이고 클릭 시 `onWriteReply`를 호출합니다.
 * - 첫 버튼은 열렸을 때, 둘째 버튼은 항상 호버·누름 색이 바뀝니다. 시안에 닫힌 첫 버튼의 호버·누름 색이 없어 넣지 않았습니다.
 * - `disabled`는 두 버튼에 함께 적용됩니다.
 * - Figma Selected 상태에 함께 그려진 댓글 카드는 이 컴포넌트에 포함하지 않습니다.
 *
 * @author suhyeon
 */

interface ViewMoreReplyProps {
  /** 첫 버튼에 보일 문구(예: '답글 3개') */
  text: string;
  /** 답글 쓰기 버튼 클릭 시 실행할 핸들러 */
  onWriteReply?: () => void;
  /** 두 버튼 공통 비활성 (default: false) */
  disabled?: boolean;
  /** 펼침 상태일 때만 아래에 렌더할 답글 영역 */
  replyComponent?: ReactNode;
  /** 펼침 상태. 넘기면 부모가 상태를 관리하고, 넘기지 않으면 내부에서 관리합니다. */
  isOpen?: boolean;
  /** 첫 버튼을 눌러 펼침 상태가 바뀔 때 다음 상태와 함께 호출합니다. `isOpen`을 넘길 때 함께 넘깁니다. */
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * @example
 * ```tsx
 * <ViewMoreReply
 *   text="답글 3개"
 *   onWriteReply={handleWriteReply}
 *   replyComponent={<ReplyList replies={replies} />}
 * />
 *
 * // 부모가 펼침 상태를 관리할 때
 * <ViewMoreReply
 *   text="답글 3개"
 *   isOpen={isRepliesOpen}
 *   onOpenChange={setIsRepliesOpen}
 *   replyComponent={<ReplyList replies={replies} />}
 * />
 * ```
 */

const ViewMoreReply = ({
  text,
  onWriteReply,
  disabled = false,
  replyComponent,
  isOpen: isOpenProp,
  onOpenChange,
}: ViewMoreReplyProps) => {
  const t = useTranslations("ViewMoreReply");
  const [isOpenState, setIsOpenState] = useState(false);
  const isOpen = isOpenProp ?? isOpenState;

  const toggle = () => {
    setIsOpenState(!isOpen);
    onOpenChange?.(!isOpen);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex min-h-10 items-center gap-3 text-body1-medium">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={isOpen}
          disabled={disabled}
          className={cn(
            "flex items-center gap-1",
            isOpen
              ? "text-brand-normal-default hover:text-brand-normal-hover active:text-brand-normal-pressed disabled:text-brand-normal-disabled"
              : "text-layout-header-default disabled:text-neutral-strong-disabled"
          )}
        >
          <span>{text}</span>
          <Icon name="ChevronDown" size={24} className={cn(isOpen && "rotate-180")} />
        </button>
        <button
          type="button"
          onClick={onWriteReply}
          disabled={disabled}
          className="text-neutral-strong-default hover:text-neutral-strong-hover active:text-neutral-strong-pressed disabled:text-neutral-strong-disabled"
        >
          {t("writeReply")}
        </button>
      </div>
      {isOpen && replyComponent}
    </div>
  );
};

export default ViewMoreReply;
