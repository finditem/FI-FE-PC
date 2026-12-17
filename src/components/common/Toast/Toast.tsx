import { ToastType } from "@/types/ToastTypes";
import { cn } from "@/utils";
import { TOAST_A11Y_CONFIG, TOAST_CONFIG } from "./ToastTypes";
import Icon from "../Icon/Icon";

/**
 * 저장 완료나 오류처럼 간단한 상태를 잠시 알려 주는 토스트입니다. Figma 데스크탑 버전 Toast를 따릅니다.
 *
 * @remarks
 * - 화면에 직접 두지 않고 `useToast`의 `addToast`로 띄웁니다. 위치와 사라지는 시간은 `ToastProvider`가 정합니다.
 * - `type`에 따라 앞쪽 원형 아이콘의 색과 모양이 달라집니다. success는 초록 체크, error는 빨간 X, warning은 노란 느낌표입니다.
 * - error는 `role="alert"`로 바로 읽히고, 나머지는 `role="status"`로 읽힙니다.
 * - 너비는 Figma대로 358px이며, 메시지가 길면 줄바꿈됩니다.
 *
 * @author suhyeon
 */

interface ToastProps {
  /** 토스트에 표시될 메시지 */
  message: string;
  /** 토스트 종류 */
  type: ToastType;
}

/**
 * @example
 * ```tsx
 * <Toast message="신고가 접수되었어요" type="success" />
 * ```
 */

const Toast = ({ message, type }: ToastProps) => {
  const { bg, icon, size } = TOAST_CONFIG[type] ?? TOAST_CONFIG.success;
  const { role, ariaLive } = TOAST_A11Y_CONFIG[type] ?? TOAST_A11Y_CONFIG.success;

  return (
    <div
      role={role}
      aria-live={ariaLive}
      aria-atomic="true"
      className="w-[358px] gap-3 rounded-lg bg-toast px-5 py-[13px] text-body1-semibold text-white flex-center"
    >
      <span aria-hidden="true" className={cn(bg, "size-5 shrink-0 rounded-full flex-center")}>
        <Icon name={icon} size={size} />
      </span>
      <p className="min-w-0 break-words">{message}</p>
    </div>
  );
};

export default Toast;
