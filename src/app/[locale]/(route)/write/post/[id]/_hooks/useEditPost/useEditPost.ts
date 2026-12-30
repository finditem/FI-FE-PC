import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { useRouter } from "@/i18n/navigation";
import { MOCK_POST_EDIT_RESULT } from "@/mock/data";
import type { PostWriteFormValues } from "../../../_types/PostWriteFormValues";

/** FI-FE `POST_EDIT_LIMIT_COUNT`와 같은 1분 내 수정 가능 횟수 */
const POST_EDIT_LIMIT_COUNT = 5;

class PostEditRateLimitError extends Error {
  constructor(readonly retryAfterSeconds: number) {
    super("mock post edit rate limited");
  }
}

// TODO(수현): 게시글 수정 API를 옮길 때 FI-FE `usePutPost`, `usePostEditSubmit`처럼 폼 값을 FormData로 보내고 `POST429-UPDATE_RATE_LIMITED` 응답으로 제한을 나눈다.
const requestEditPost = async (_values: PostWriteFormValues) => {
  if (MOCK_POST_EDIT_RESULT.isEditRateLimited) {
    throw new PostEditRateLimitError(MOCK_POST_EDIT_RESULT.retryAfterSeconds);
  }
  if (MOCK_POST_EDIT_RESULT.shouldEditFail) {
    throw new Error("mock post edit failure");
  }
};

interface UseEditPostOptions {
  /** 수정하는 게시글 ID. 수정을 마치면 이 게시글 상세로 옮깁니다. */
  postId: number;
  /** 수정 횟수 제한에 걸렸을 때 다시 시도할 수 있기까지 남은 초와 함께 호출합니다. */
  onEditLimitExceeded: (retryAfterSeconds: number) => void;
}

/**
 * 게시글 수정 요청을 보내고 결과를 토스트로 알리는 훅입니다. FI-FE `usePutPost`의 흐름을 따릅니다.
 *
 * @remarks
 * - 성공하면 Figma `FNC-026_게시글_수정 완료_PC`대로 성공 토스트를 띄우고 게시글 상세로 옮깁니다. 뒤로 가기로 수정 화면에 돌아오지 않게 `replace`를 씁니다.
 * - 수정 횟수 제한에 걸리면 Figma `FNC-026_게시글_수정 횟수 제한_PC`대로 경고 토스트를 띄우고 `onEditLimitExceeded`를 호출합니다.
 * - 그 밖의 실패는 Figma `FNC-026_게시글_수정 실패_PC`의 실패 토스트를 띄우고, FI-FE처럼 고친 내용을 잃지 않게 수정 화면에 머뭅니다.
 * - 지금은 `MOCK_POST_EDIT_RESULT`로 성공, 실패, 제한을 흉내 냅니다.
 *
 * @returns 요청 중 여부 `isPending`, 폼 값을 받아 수정하는 `editPost`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { isPending, editPost } = useEditPost({ postId, onEditLimitExceeded: activateLimit });
 * ```
 */
export const useEditPost = ({ postId, onEditLimitExceeded }: UseEditPostOptions) => {
  const t = useTranslations("PostEditPage");
  const { addToast } = useToast();
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const editPost = async (values: PostWriteFormValues) => {
    setIsPending(true);

    try {
      await requestEditPost(values);
      addToast(t("editSuccess"), "success");
      router.replace(`/list/${postId}`);
    } catch (error) {
      if (error instanceof PostEditRateLimitError) {
        onEditLimitExceeded(error.retryAfterSeconds);
        addToast(t("limitExceeded", { count: POST_EDIT_LIMIT_COUNT }), "warning");
        return;
      }
      addToast(t("editError"), "error");
    } finally {
      setIsPending(false);
    }
  };

  return { isPending, editPost };
};
