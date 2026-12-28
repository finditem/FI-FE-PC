"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bookmark, ContentShareModal, Icon, ReportModal } from "@/components/common";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import { useToggleFavorite } from "../../../../_hooks/useToggleFavorite/useToggleFavorite";
import type { ListDetailPost } from "../../../../_types/ListDetailPost";
import BlockAuthorModal from "../BlockAuthorModal/BlockAuthorModal";
import LoginRequiredModal from "../LoginRequiredModal/LoginRequiredModal";
import PostMoreMenu from "../PostMoreMenu/PostMoreMenu";

const ACTION_BUTTON_STYLE = "flex size-[50px] items-center justify-center";

/**
 * 게시글 정보 오른쪽 위의 즐겨찾기·공유·더보기 버튼 묶음입니다.
 *
 * @remarks
 * - 버튼은 Figma대로 50px 칸 가운데에 24px 아이콘을 두고 2px 간격으로 놓습니다.
 * - 즐겨찾기는 `useToggleFavorite`로 켜고 끄며 결과를 토스트로 알립니다. 로그인하지 않았으면 `LoginRequiredModal`을 띄웁니다.
 * - 공유를 누르면 지금 주소로 `ContentShareModal`을 엽니다. 카카오톡 공유 카드에는 게시글 제목, 본문, 대표 사진, 주소를 넣습니다.
 * - 더보기를 누르면 `PostMoreMenu`로 작성자 신고하기·차단하기 메뉴를 엽니다. 신고하기는 `ReportModal`을, 차단하기는 `BlockAuthorModal`을 엽니다. 로그인하지 않았으면 메뉴를 고른 뒤 `LoginRequiredModal`을 띄웁니다.
 *
 * @param post - 보여 주는 게시글
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostActions post={post} />
 * ```
 */
const PostActions = ({ post }: { post: ListDetailPost }) => {
  const t = useTranslations("PostInformation");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  // 공유 주소는 브라우저에서만 알 수 있어 공유 버튼을 누를 때 정한다. 빈 문자열이면 모달을 닫은 상태다.
  const [shareLink, setShareLink] = useState("");
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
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
      {/* TODO(수현): 내 게시글이면 수정·삭제·찾음 상태 변경 메뉴로 나눈다. */}
      <PostMoreMenu
        buttonClassName={ACTION_BUTTON_STYLE}
        onReport={requireLogin(() => setIsReportOpen(true))}
        onBlock={requireLogin(() => setIsBlockOpen(true))}
      />

      <LoginRequiredModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="POST"
        targetId={post.postId}
      />
      <BlockAuthorModal isOpen={isBlockOpen} onClose={() => setIsBlockOpen(false)} />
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
