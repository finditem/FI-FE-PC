"use client";

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils";
import { useModalBackdrop, useModalLockAndEsc } from "@/hooks";

/**
 * 모달의 공통 레이아웃입니다. 어두운 배경 위 가운데에 흰 카드를 띄웁니다.
 *
 * @remarks
 * - `document.body`에 포털로 그리며, 서버 렌더링 중에는 `document`가 없으므로 클라이언트에 마운트된 뒤에만 그립니다.
 * - 열려 있는 동안 페이지 스크롤을 막고 ESC 키와 배경 클릭으로 `onClose`를 호출합니다.
 * - 접근성 이름은 `labelledBy`, 설명은 `describedBy`에 각각 제목과 내용 요소의 id를 넘겨 연결합니다.
 * - 카드 모서리는 기본 8px이고, 시안이 다르면 `roundedClassName`으로 바꿉니다. `cn`이 겹치는 클래스를 정리하지 않으므로 모서리는 `className` 대신 이 prop으로 넘깁니다.
 * - 배경은 기본 검정 60%이고, 시안이 다르면 같은 이유로 `dimClassName`으로 바꿉니다.
 *
 * @author suhyeon
 */

interface ModalLayoutProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 모달 닫기 핸들러 (ESC/백드롭 포함) */
  onClose?: () => void;
  /** 모달 내부 자식 컴포넌트 */
  children: ReactNode;
  /** 모달 카드에 적용할 클래스 */
  className?: string;
  /** 모달 카드 모서리 클래스 (default: 'rounded-lg') */
  roundedClassName?: string;
  /** 모달 뒤 배경색 클래스 (default: 'bg-black/60') */
  dimClassName?: string;
  /** 모달 제목 요소의 id (`aria-labelledby`) */
  labelledBy?: string;
  /** 모달 내용 요소의 id (`aria-describedby`) */
  describedBy?: string;
}

/**
 * @example
 * ```tsx
 * <ModalLayout isOpen={isOpen} onClose={onClose} labelledBy={titleId} className="gap-6 p-6">
 *   <h2 id={titleId}>모달 제목</h2>
 * </ModalLayout>
 * ```
 */

const ModalLayout = ({
  isOpen,
  onClose,
  children,
  className,
  roundedClassName = "rounded-lg",
  dimClassName = "bg-black/60",
  labelledBy,
  describedBy,
}: ModalLayoutProps) => {
  const [mounted, setMounted] = useState(false);
  useModalLockAndEsc({ isOpen, onClose });
  const onBackdropMouseDown = useModalBackdrop({ onClose });

  useEffect(() => setMounted(true), []);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      onMouseDown={onBackdropMouseDown}
      className={cn("fixed inset-0 z-50 flex items-center justify-center", dimClassName)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={cn("flex flex-col overflow-hidden bg-white", roundedClassName, className)}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

export default ModalLayout;
