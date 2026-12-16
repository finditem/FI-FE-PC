"use client";

import { useEffect } from "react";

/**
 * 모달이 열려 있는 동안 페이지 스크롤을 잠그고 ESC 키로 닫을 수 있게 하는 훅입니다. FI-FE `useOverlayHandlers`의 같은 이름 훅을 옮겼습니다.
 *
 * @remarks
 * - `isOpen`이 `false`가 되거나 언마운트되면 저장해 둔 `body`의 `overflow`를 되돌리고 키 리스너를 지웁니다.
 *
 * @param isOpen - 모달 열림 여부
 * @param onClose - ESC 키 입력 시 실행할 닫기 핸들러
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * useModalLockAndEsc({ isOpen, onClose: () => setIsOpen(false) });
 * ```
 */
const useModalLockAndEsc = ({ isOpen, onClose }: { isOpen: boolean; onClose?: () => void }) => {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);
};

export default useModalLockAndEsc;
