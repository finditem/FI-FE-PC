"use client";

import { MouseEvent } from "react";

/**
 * 모달 배경(백드롭)을 눌렀을 때만 모달을 닫는 핸들러를 돌려주는 훅입니다. FI-FE `useOverlayHandlers`의 같은 이름 훅을 옮겼습니다.
 *
 * @remarks
 * - 모달 안쪽을 누른 경우에는 닫히지 않습니다.
 * - 돌려받은 핸들러는 배경 요소의 `onMouseDown`에 연결합니다. 안쪽에서 눌러 배경에서 뗀 드래그로 닫히지 않게 하기 위함입니다.
 *
 * @param onClose - 배경 클릭 시 실행할 닫기 핸들러
 * @returns 배경 요소의 `onMouseDown`에 넘길 핸들러
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const onBackdropMouseDown = useModalBackdrop({ onClose: () => setIsOpen(false) });
 *
 * <div onMouseDown={onBackdropMouseDown}>...</div>
 * ```
 */
const useModalBackdrop = ({ onClose }: { onClose?: () => void }) => {
  return (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose?.();
  };
};

export default useModalBackdrop;
