"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Toast } from "@/components/common";
import { ToastContext } from "@/context/ToastContext";
import { useIsHeaderHidden } from "@/hooks";
import { ToastType } from "@/types/ToastTypes";
import { cn } from "@/utils";

const TOAST_DURATION_MS = 3000;

/**
 * `useToast`로 띄운 토스트를 화면 위쪽 가운데에 쌓아 보여 주는 Provider입니다.
 *
 * @remarks
 * - 토스트는 `document.body`에 포털로 그려 다른 레이어보다 위에 보이며, 3초 뒤 사라집니다.
 * - Figma Height spec대로 헤더가 있는 화면에서는 화면 위에서 100px(헤더 80px 아래 20px), 헤더가 없는 화면(로그인, 회원가입)에서는 50px에 띄웁니다.
 * - 여러 개를 띄우면 8px 간격으로 아래로 쌓입니다. 등장은 CSS 애니메이션(`animate-toast-in`)으로 처리하고 사라질 때는 애니메이션 없이 빠집니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ToastProvider>{children}</ToastProvider>
 * ```
 */
export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const idRef = useRef(0);
  const [toasts, setToasts] = useState<{ id: number; message: string; type: ToastType }[]>([]);
  const [mounted, setMounted] = useState(false);
  const isHeaderHidden = useIsHeaderHidden();

  useEffect(() => setMounted(true), []);

  const addToast = (message: string, type: ToastType) => {
    const id = (idRef.current += 1);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, TOAST_DURATION_MS);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {mounted &&
        createPortal(
          <div
            className={cn(
              "pointer-events-none fixed inset-x-0 z-[10000] flex flex-col items-center gap-2",
              isHeaderHidden ? "top-[50px]" : "top-[100px]"
            )}
          >
            {toasts.map((toast) => (
              <div key={toast.id} className="animate-toast-in">
                <Toast message={toast.message} type={toast.type} />
              </div>
            ))}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
};
