"use client";

import { createContext, useContext } from "react";
import { ToastType } from "@/types/ToastTypes";

type ToastContextType = {
  /** 토스트 메시지 추가 함수 */
  addToast: (message: string, type: ToastType) => void;
};

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

/**
 * 토스트 메시지를 띄우는 훅입니다.
 *
 * @remarks
 * - `ToastProvider` 하위에서만 사용해야 합니다. `[locale]/layout.tsx`에서 모든 화면을 감싸 두었습니다.
 * - 띄운 토스트는 3초 뒤 사라집니다.
 *
 * @returns `addToast(message, type)`를 담은 객체
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { addToast } = useToast();
 *
 * addToast(t("reportDone"), "success");
 * ```
 */
export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast 훅은 반드시 ToastProvider 안에서 사용해야 합니다.");
  }
  return context;
};
