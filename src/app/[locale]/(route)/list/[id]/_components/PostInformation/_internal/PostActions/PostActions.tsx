"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bookmark, ContentShareModal, Icon, ReportModal } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import { GuestLoginModal } from "@/components/domain";
import { useRouter } from "@/i18n/navigation";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import { useToggleFavorite } from "../../../../_hooks/useToggleFavorite/useToggleFavorite";
import type { ListDetailPost } from "../../../../_types/ListDetailPost";
import BlockAuthorModal from "../BlockAuthorModal/BlockAuthorModal";
import DeletePostModal from "../DeletePostModal/DeletePostModal";
import PostMoreMenu from "../PostMoreMenu/PostMoreMenu";

const ACTION_BUTTON_STYLE = "flex size-[50px] items-center justify-center";

// TODO(수현): 확인 필요 - Figma 메뉴 글자색 `Accents/Red`(#ff383c)는 Tailwind 설정에 연결된 토큰이 없어 값을 그대로 쓴다.
const AUTHOR_MENU_TEXT_COLOR = "text-[#ff383c]";
// Figma 내 게시글 메뉴 글자색(#5d5d5d)은 `KebabMenu` 기본 글자색(#242424)과 달라 `neutral.normal.default`로 맞춘다.
const MY_MENU_TEXT_COLOR = "text-neutral-normal-default";

interface PostActionsProps {
  /** 보여 주는 게시글 */
  post: ListDetailPost;
  /** 지금 게시글 상태. 내 게시글 메뉴의 상태 변경 문구를 정합니다. */
  postStatus: ListDetailPost["postStatus"];
  /** 상태 변경 요청 중 여부. `true`면 상태 변경 메뉴를 로딩으로 보여 줍니다. */
  isStatusPending: boolean;
  /** 상태 변경 메뉴를 눌렀을 때 호출합니다. */
  onToggleStatus: () => void;
}

/**
 * 게시글 정보 오른쪽 위의 즐겨찾기·공유·더보기 버튼 묶음입니다.
 *
 * @remarks
 * - 버튼은 Figma대로 50px 칸 가운데에 24px 아이콘을 두고 2px 간격으로 놓습니다.
 * - 즐겨찾기는 `useToggleFavorite`로 켜고 끄며 결과를 토스트로 알립니다. 로그인하지 않았으면 공통 `GuestLoginModal`을 띄웁니다.
 * - 공유를 누르면 지금 주소로 `ContentShareModal`을 엽니다. 카카오톡 공유 카드에는 게시글 제목, 본문, 대표 사진, 주소를 넣습니다.
 * - 다른 사람의 글에서 더보기를 누르면 `PostMoreMenu`로 작성자 신고하기·차단하기 메뉴를 엽니다. 신고하기는 `ReportModal`을, 차단하기는 `BlockAuthorModal`을 엽니다. 로그인하지 않았으면 메뉴를 고른 뒤 `GuestLoginModal`을 띄웁니다.
 * - 내 글이면 게시글 수정하기·삭제하기·상태 변경 메뉴를 엽니다. 수정하기는 게시글 수정 화면(`/write/post/{id}`)으로 옮기고, 삭제하기는 `DeletePostModal`을 열고, 상태 변경은 `onToggleStatus`를 호출합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { postStatus, isPending, togglePostStatus } = useChangePostStatus(post.postStatus);
 *
 * <PostActions
 *   post={post}
 *   postStatus={postStatus}
 *   isStatusPending={isPending}
 *   onToggleStatus={togglePostStatus}
 * />
 * ```
 */
const PostActions = ({ post, postStatus, isStatusPending, onToggleStatus }: PostActionsProps) => {
  const t = useTranslations("PostInformation");
  const router = useRouter();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  // 공유 주소는 브라우저에서만 알 수 있어 공유 버튼을 누를 때 정한다. 빈 문자열이면 모달을 닫은 상태다.
  const [shareLink, setShareLink] = useState("");
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { isFavorite, isPending, toggleFavorite } = useToggleFavorite({
    initialIsFavorite: post.isFavorite,
    onLoginRequired: () => setIsLoginModalOpen(true),
  });

  // TODO(수현): 로그인 상태를 옮길 때 mock 대신 실제 로그인 여부로 바꾼다.
  const requireLogin = (action: () => void) => () => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }
    action();
  };

  const authorMenuItems: KebabMenuItem[] = [
    {
      text: t("reportAuthor"),
      icon: { name: "UserReport" },
      textColor: AUTHOR_MENU_TEXT_COLOR,
      onClick: requireLogin(() => setIsReportOpen(true)),
    },
    {
      text: t("blockAuthor"),
      icon: { name: "UserBlock" },
      textColor: AUTHOR_MENU_TEXT_COLOR,
      onClick: requireLogin(() => setIsBlockOpen(true)),
    },
  ];

  const myMenuItems: KebabMenuItem[] = [
    {
      text: t("editPost"),
      icon: { name: "Edit" },
      textColor: MY_MENU_TEXT_COLOR,
      onClick: () => router.push(`/write/post/${post.postId}`),
    },
    {
      text: t("deletePost"),
      icon: { name: "Trash" },
      danger: true,
      onClick: () => setIsDeleteOpen(true),
    },
    {
      text:
        postStatus === "FOUND"
          ? t("changeToSearching", { postType: post.postType })
          : t("changeToFound"),
      icon: { name: "ArrowSwitchHorizontal" },
      textColor: MY_MENU_TEXT_COLOR,
      loading: isStatusPending,
      onClick: onToggleStatus,
    },
  ];

  return (
    <div className="flex gap-0.5">
      <Bookmark
        isActive={isFavorite}
        ariaLabel={t("favoriteAriaLabel")}
        disabled={isPending}
        onClick={toggleFavorite}
        className={ACTION_BUTTON_STYLE}
      />
      <button
        type="button"
        aria-label={t("shareAriaLabel")}
        onClick={() => setShareLink(window.location.href)}
        className={ACTION_BUTTON_STYLE}
      >
        <Icon name="Share" size={24} />
      </button>
      {/* TODO(수현): 게시글 상세 API를 옮길 때 mock 대신 응답의 `isMine`으로 나눈다. */}
      <PostMoreMenu
        buttonClassName={ACTION_BUTTON_STYLE}
        items={MOCK_LIST_DETAIL_VIEWER.isMine ? myMenuItems : authorMenuItems}
      />

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="POST"
        targetId={post.postId}
      />
      <BlockAuthorModal isOpen={isBlockOpen} onClose={() => setIsBlockOpen(false)} />
      <DeletePostModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} />
      <ContentShareModal
        isOpen={shareLink !== ""}
        onClose={() => setShareLink("")}
        objectType="location"
        metaData={{
          title: post.title,
          summary: post.content,
          // 카카오 공유 카드는 절대 주소의 사진만 읽을 수 있어 대표 사진 주소를 공유 주소 기준으로 바꾼다.
          thumbnailUrl:
            shareLink && post.imageUrls[0] ? new URL(post.imageUrls[0], shareLink).href : undefined,
          address: post.address,
          likeCount: post.favoriteCount,
          commentCount: post.commentCount,
          viewCount: post.viewCount,
          link: shareLink,
        }}
      />
    </div>
  );
};

export default PostActions;
