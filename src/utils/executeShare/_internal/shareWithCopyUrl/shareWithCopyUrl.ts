import { ToastType } from "@/types/ToastTypes";

interface ShareWithCopyUrlMessages {
  success: string;
  error: string;
}

/**
 * 링크를 클립보드에 복사하고 결과를 토스트로 알립니다.
 *
 * @param url - 복사할 주소
 * @param addToast - `useToast`의 `addToast`
 * @param messages - 성공·실패 토스트 문구
 *
 * @author jikwon
 */
export const shareWithCopyUrl = async (
  url: string,
  addToast: (message: string, type: ToastType) => void,
  messages: ShareWithCopyUrlMessages
) => {
  try {
    await navigator.clipboard.writeText(url);
    addToast(messages.success, "success");
  } catch {
    addToast(messages.error, "error");
  }
};
