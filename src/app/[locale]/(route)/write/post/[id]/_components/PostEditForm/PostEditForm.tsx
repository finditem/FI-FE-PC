"use client";

import { useTranslations } from "next-intl";
import type { MOCK_LIST_DETAIL_POST } from "@/mock/data";
import { WriteForm } from "../../../_components";
import { useEditPost } from "../../_hooks/useEditPost/useEditPost";
import { usePostEditRateLimit } from "../../_hooks/usePostEditRateLimit/usePostEditRateLimit";

interface PostEditFormProps {
  // TODO(수현): 게시글 상세 API를 옮길 때 응답 타입으로 바꾼다.
  /** 수정할 게시글 */
  post: typeof MOCK_LIST_DETAIL_POST;
}

/**
 * 게시글 수정 폼입니다. Figma `FNC-026_게시글_수정_PC`대로 글쓰기 폼(`WriteForm`)에 게시글 값을 채우고 버튼을 "수정 완료"로 바꿉니다.
 *
 * @remarks
 * - 카테고리, 제목, 내용, 날짜, 위치를 게시글 값으로 채웁니다. 시안처럼 이미지 칸은 비워 둡니다.
 * - 수정 완료를 누르면 `useEditPost`로 수정합니다. 수정 횟수 제한에 걸리면 Figma `FNC-026_게시글_수정 횟수 제한_PC`대로 버튼을 회색으로 끄고 "N초 후 다시 시도"로 바꿉니다.
 * - 수정할 때는 매뉴얼 안내 모달을 띄우지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostEditForm post={post} />
 * ```
 */
const PostEditForm = ({ post }: PostEditFormProps) => {
  const t = useTranslations("PostEditPage");
  const { isRateLimited, remainingSeconds, activateLimit } = usePostEditRateLimit(post.postId);
  const { isPending, editPost } = useEditPost({
    postId: post.postId,
    onEditLimitExceeded: activateLimit,
  });

  return (
    <WriteForm
      defaultValues={{
        images: [],
        category: post.category,
        title: post.title,
        content: post.content,
        date: post.lostDate,
        address: post.address,
      }}
      submitLabel={isRateLimited ? t("retryCountdown", { seconds: remainingSeconds }) : t("submit")}
      isSubmitLocked={isPending}
      isRateLimited={isRateLimited}
      onSubmitPost={editPost}
    />
  );
};

export default PostEditForm;
