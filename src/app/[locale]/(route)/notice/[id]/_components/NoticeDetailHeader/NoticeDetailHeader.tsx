"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ContentShareModal, Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import type { Notice } from "../../../_types/Notice";

/**
 * 공지사항 상세 위쪽의 이전으로 링크, 화면 이름, 공유 버튼입니다.
 *
 * @remarks
 * - 이전으로는 공지사항 목록으로 이동합니다. 주소로 바로 들어온 사람도 목록으로 갈 수 있게 브라우저 뒤로 가기 대신 링크로 둡니다.
 * - 공유를 누르면 지금 주소로 `ContentShareModal`을 엽니다. 카카오톡 공유 카드는 FI-FE처럼 `feed` 템플릿을 씁니다.
 *
 * @param notice - 보고 있는 공지사항
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeDetailHeader notice={notice} />
 * ```
 */
const NoticeDetailHeader = ({ notice }: { notice: Notice }) => {
  const t = useTranslations("NoticeDetailHeader");
  // 공유 주소는 브라우저에서만 알 수 있어 공유 버튼을 누를 때 정한다. 빈 문자열이면 모달을 닫은 상태다.
  const [shareLink, setShareLink] = useState("");
  const { title, content, thumbnailUrl, likeCount, commentCount, viewCount } = notice;

  return (
    <div className="flex flex-col items-start gap-2">
      <Link
        href="/notice"
        className="flex items-center gap-1.5 text-body1-medium text-neutral-normal-default"
      >
        <Icon name="ArrowLeft" size={18} />
        {t("back")}
      </Link>

      <div className="flex w-full items-center justify-between">
        {/* 문서 제목(h1)은 공지사항 글 제목이라 화면 이름은 문단으로 둔다. */}
        <p className="text-h1-bold text-layout-header-default">{t("title")}</p>
        <button
          type="button"
          aria-label={t("share")}
          onClick={() => setShareLink(window.location.href)}
          className="size-10 flex-center"
        >
          <Icon name="Share" size={24} />
        </button>
      </div>

      <ContentShareModal
        isOpen={shareLink !== ""}
        onClose={() => setShareLink("")}
        objectType="feed"
        metaData={{
          title,
          summary: content,
          // 카카오 공유 카드는 절대 주소의 사진만 읽을 수 있어 공유 주소 기준으로 바꾼다.
          thumbnailUrl:
            shareLink && thumbnailUrl ? new URL(thumbnailUrl, shareLink).href : undefined,
          likeCount,
          commentCount,
          viewCount,
          link: shareLink,
        }}
      />
    </div>
  );
};

export default NoticeDetailHeader;
