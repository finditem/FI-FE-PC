"use client";

import { useState } from "react";
import { CommentList, GuestLoginModal } from "@/components";
import { useNoticeComments } from "../../_hooks/useNoticeComments/useNoticeComments";
import { AddedNoticeRepliesContext } from "../../_hooks/useNoticeReplies/AddedNoticeRepliesContext";
import { useNoticeReplies } from "../../_hooks/useNoticeReplies/useNoticeReplies";
import { useSubmitNoticeComment } from "../../_hooks/useSubmitNoticeComment/useSubmitNoticeComment";
import NoticeCommentInput from "./_internal/NoticeCommentInput/NoticeCommentInput";

// 공통 `CommentList`의 제목 크기와 간격은 게시글 상세 기준이라, 공지사항 시안의 제목(16px)과 간격으로 바꾼다.
const COMMENT_LIST_STYLE =
  "[&_h2+ul]:mt-[18px] [&_h2]:h-[58px] [&_h2]:pt-[17px] [&_h2]:text-body1-semibold";

// TODO(지권): 댓글 PR(#159, #162, #165, #168, #169)이 머지되면 좋아요, 신고·차단·삭제 메뉴, 이미지 첨부를 연결한다.
/**
 * 공지사항 상세 아래의 댓글 구역입니다. 공통 `CommentList`에 이 화면의 댓글·답글 훅을 연결하고, 그 아래에 댓글 입력 칸을 둡니다. Figma 공지사항 상세(22006:72122)를 따릅니다.
 *
 * @remarks
 * - 등록한 댓글은 목록 맨 앞에, 답글은 그 댓글의 답글 칸 맨 뒤에 붙습니다. 로그인하지 않았으면 `GuestLoginModal`을 띄웁니다.
 * - 좋아요, 댓글 메뉴, 이미지 첨부는 버튼만 있고 아직 연결하지 않았습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeComments />
 * ```
 */
const NoticeComments = () => {
  const { comments, totalCount, loadMore, addComment, addReply, addedReplies } =
    useNoticeComments();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const { submitComment } = useSubmitNoticeComment({
    onLoginRequired: () => setIsLoginModalOpen(true),
    onSuccess: (comment, parentId) =>
      parentId === undefined ? addComment(comment) : addReply(parentId, comment),
  });

  return (
    <div className="mt-6 flex flex-col gap-[42px]">
      <div className={COMMENT_LIST_STYLE}>
        <AddedNoticeRepliesContext value={addedReplies}>
          <CommentList
            comments={comments}
            totalCount={totalCount}
            onLoadMore={loadMore}
            useFetchReplies={useNoticeReplies}
            onSubmitReply={submitComment}
          />
        </AddedNoticeRepliesContext>
      </div>
      <NoticeCommentInput onSubmit={submitComment} />

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};

export default NoticeComments;
