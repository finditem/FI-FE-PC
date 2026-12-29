import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import type { ListDetailPostStatus } from "../../_types/ListDetailPost";

// TODO(수현): 게시글 상태 변경 API(`PUT /posts/{id}/status`)를 옮길 때 FI-FE `usePutPostStatus`처럼 실제 요청으로 바꾼다.
const requestChangePostStatus = async () => {
  if (MOCK_LIST_DETAIL_VIEWER.shouldStatusChangeFail) {
    throw new Error("mock status change failure");
  }
};

/**
 * 내 게시글을 찾았음 상태와 찾는 중 상태 사이에서 바꾸고, 결과를 토스트로 알리는 훅입니다. Figma `FNC-028_게시글_찾음상태변경` 시안을 따릅니다.
 *
 * @remarks
 * - 요청이 성공하면 상태를 바꾸고 성공 토스트를, 실패하면 상태를 그대로 두고 실패 토스트를 띄웁니다.
 * - 요청 중에는 `isPending`이 `true`이므로 메뉴 항목을 로딩으로 보여 중복 요청을 막습니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER.shouldStatusChangeFail`로 실패를 흉내 냅니다.
 *
 * @param initialStatus - 처음 게시글 상태
 *
 * @returns 현재 상태 `postStatus`, 요청 중 여부 `isPending`, 상태를 반대로 바꾸는 함수 `togglePostStatus`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { postStatus, isPending, togglePostStatus } = useChangePostStatus(post.postStatus);
 * ```
 */
export const useChangePostStatus = (initialStatus: ListDetailPostStatus) => {
  const t = useTranslations("PostInformation");
  const { addToast } = useToast();
  const [postStatus, setPostStatus] = useState(initialStatus);
  const [isPending, setIsPending] = useState(false);

  const togglePostStatus = async () => {
    const next = postStatus === "FOUND" ? "SEARCHING" : "FOUND";
    setIsPending(true);

    try {
      await requestChangePostStatus();
      setPostStatus(next);
      addToast(
        t(next === "FOUND" ? "changeToFoundSuccess" : "changeToSearchingSuccess"),
        "success"
      );
    } catch {
      addToast(t(next === "FOUND" ? "changeToFoundError" : "changeToSearchingError"), "error");
    } finally {
      setIsPending(false);
    }
  };

  return { postStatus, isPending, togglePostStatus };
};
