"use client";

import { ReactNode, useId } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Button from "../Buttons/Button/Button";
import Icon, { Props as IconProps } from "../Icon/Icon";
import ModalLayout from "./_internal/ModalLayout/ModalLayout";

/**
 * 삭제·결제처럼 중요한 작업 전에 확인·취소를 묻는 모달입니다. Figma 데스크탑 버전 Confirm을 따릅니다.
 *
 * @remarks
 * - 어두운 배경(Dim) 위 320px 카드에 제목, 내용, 취소·확인 버튼을 보여 줍니다. `icon`을 넘기면 제목 위에 48px 원형 아이콘이 붙습니다(Figma With icon).
 * - ESC 키와 배경 클릭은 `onClose`를, 버튼은 각각 `onCancel`, `onConfirm`을 호출합니다. 닫기까지 해야 하면 핸들러 안에서 함께 처리합니다.
 * - 시안에 제목만 있으면 `content`를 넘기지 않습니다.
 * - 되돌릴 수 없는 작업의 시안(회원 탈퇴)은 확인 버튼이 빨갛고 카드가 350px, 배경이 검정 50%여서 `variant="danger"`로 그립니다.
 * - Figma의 Small 크기는 시안에서 쓰지 않는 것으로 흐리게 표시되어 있어 Medium만 옮겼습니다.
 *
 * @author suhyeon
 */

type ConfirmModalVariant = "brand" | "danger";

interface ConfirmModalProps {
  /** 모달 제목 */
  title: ReactNode;
  /** 모달 내용. 넘기지 않으면 제목만 보여 줍니다. */
  content?: ReactNode;
  /** 확인 버튼 색과 카드 모양. danger는 되돌릴 수 없는 작업에 씁니다. (default: 'brand') */
  variant?: ConfirmModalVariant;
  /** 제목 위 원형 아이콘 (이름과 접근성 라벨만 사용) */
  icon?: Pick<IconProps, "name" | "title">;
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (ESC/백드롭 포함) */
  onClose: () => void;
  /** 확인 버튼 클릭 핸들러 */
  onConfirm: () => void;
  /** 취소 버튼 클릭 핸들러 */
  onCancel: () => void;
  /** 확인 버튼 문구 (default: 번역된 '확인') */
  confirmLabel?: string;
  /** 취소 버튼 문구 (default: 번역된 '취소') */
  cancelLabel?: string;
}

/**
 * @example
 * ```tsx
 * <ConfirmModal
 *   title="게시글을 삭제할까요?"
 *   content="삭제한 게시글은 복구할 수 없어요."
 *   icon={{ name: "Trash" }}
 *   isOpen={isOpen}
 *   onClose={close}
 *   onCancel={close}
 *   onConfirm={handleDelete}
 * />
 * ```
 */

const CARD_WIDTH: Record<ConfirmModalVariant, string> = {
  brand: "w-80",
  danger: "w-[350px]",
};

const DIM_STYLE: Record<ConfirmModalVariant, string> = {
  brand: "bg-black/60",
  danger: "bg-dimTransparent",
};

const ConfirmModal = ({
  title,
  content,
  variant = "brand",
  icon,
  isOpen,
  onClose,
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
}: ConfirmModalProps) => {
  const t = useTranslations("ConfirmModal");
  const titleId = useId();
  const contentId = useId();

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      labelledBy={titleId}
      describedBy={content ? contentId : undefined}
      dimClassName={DIM_STYLE[variant]}
      className={cn("gap-6 p-6", CARD_WIDTH[variant])}
    >
      <div className="gap-4 flex-col-center">
        {icon && (
          <div className="size-12 rounded-full bg-fill-neutralInversed-normal-enteredSelected flex-center">
            <Icon name={icon.name} size={20} title={icon.title} className="text-white" />
          </div>
        )}
        <div className="gap-1 text-center flex-col-center">
          <h2 id={titleId} className="text-h3-semibold text-layout-header-default">
            {title}
          </h2>
          {content && (
            <p id={contentId} className="text-body2-regular text-layout-body-default">
              {content}
            </p>
          )}
        </div>
      </div>

      {/* 공통 Button의 좌우 padding이 flex 기준 너비에 더해져 확인 버튼이 넓어지므로, 2열 grid로 두 버튼 너비를 똑같이 맞춘다. */}
      <div className="grid grid-cols-2 gap-2">
        {/* Figma Medium 취소 버튼은 테두리 없는 회색 바탕이라 공통 Button 변형에 없어 클래스로 그린다. */}
        <Button
          ignoreBase
          onClick={onCancel}
          className="h-12 rounded-[10px] text-body1-semibold text-neutral-normal-default transition-colors duration-150 bg-fill-neutral-strong-default flex-center hover:text-neutral-normal-hover hover:bg-fill-neutral-strong-hover active:text-neutral-normal-pressed active:bg-fill-neutral-strong-pressed"
        >
          {cancelLabel ?? t("cancel")}
        </Button>
        {variant === "danger" ? (
          // 공통 Button에 빨간 변형이 없어 solid와 같은 테두리와 그림자에 색만 바꿔 그린다. 시안에 빨간 버튼의 hover 색이 없어 넣지 않는다.
          <Button
            ignoreBase
            onClick={onConfirm}
            className="gradient-stroke h-12 rounded-[10px] bg-system-warning text-body1-semibold text-white shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)] flex-center"
          >
            {confirmLabel ?? t("confirm")}
          </Button>
        ) : (
          <Button size="big" onClick={onConfirm}>
            {confirmLabel ?? t("confirm")}
          </Button>
        )}
      </div>
    </ModalLayout>
  );
};

export default ConfirmModal;
