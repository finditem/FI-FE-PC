"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Chip, Icon } from "@/components/common";
import type { ChipType } from "@/components/common";
import { useChangePostStatus } from "../../_hooks/useChangePostStatus/useChangePostStatus";
import { useFormatPostDate } from "../../_hooks/useFormatPostDate/useFormatPostDate";
import PostActions from "./_internal/PostActions/PostActions";
import PostChatButton from "./_internal/PostChatButton/PostChatButton";
import PostItemDetails from "./_internal/PostItemDetails/PostItemDetails";
import type { ListDetailPost } from "../../_types/ListDetailPost";

const MAX_DISPLAY_COUNT = 9999;

const formatCount = (count: number) =>
  count > MAX_DISPLAY_COUNT ? `${MAX_DISPLAY_COUNT.toLocaleString()}+` : count.toLocaleString();

/**
 * 게시글 상세 오른쪽의 게시글 정보입니다. Figma 게시글 상세 시안의 `Post Information`을 따릅니다.
 *
 * @remarks
 * - 너비는 560px이고, 위에서부터 칩과 버튼, 제목, 작성자, 본문, 등록 시각과 조회·즐겨찾기 수, 장소·날짜 칸을 둡니다.
 * - 등록 시각은 Figma 시안대로 "6일 전"·"6 days ago" 같은 경과 시간으로 보여 줍니다.
 * - 첫 칩은 찾는 중이면 분실·발견을, 찾았음 상태면 되찾음을 보여 줍니다. 내 게시글 메뉴에서 상태를 바꾸면 칩도 함께 바뀝니다.
 * - 버튼 위 467px 안에서만 세로로 스크롤되고, 아래 끝은 흰색으로 흐려 다음 내용이 있음을 보여 줍니다.
 * - 맨 아래에 채팅하러 가기 버튼을 고정해 둡니다. 누르면 로그인 안내 모달이 열립니다.
 *
 * @param post - 보여 줄 게시글
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostInformation post={post} />
 * ```
 */
const PostInformation = ({ post }: { post: ListDetailPost }) => {
  const t = useTranslations("PostInformation");
  const { postType, category, title, content, author, createdAt, viewCount, favoriteCount } = post;
  const { postStatus, isPending, togglePostStatus } = useChangePostStatus(post.postStatus);
  const formatDate = useFormatPostDate();

  const chips: { label: string; type: ChipType }[] = [
    postStatus === "FOUND"
      ? { label: t("foundStatus"), type: "toast" }
      : { label: t(`postType.${postType}`), type: "brandSubtle" },
    { label: t(`category.${category}`), type: "neutralStrong" },
  ];

  const counts = [
    { icon: "Eye", label: t("viewCount", { count: viewCount }) },
    { icon: "ItemStar", label: t("favoriteCount", { count: favoriteCount }) },
  ] as const;

  return (
    <div className="flex w-[560px] shrink-0 flex-col gap-6">
      <div className="relative h-[467px]">
        <div className="h-full overflow-y-auto no-scrollbar">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {chips.map(({ label, type }) => (
                    <Chip key={type} label={label} type={type} size="large" />
                  ))}
                </div>
                <PostActions
                  post={post}
                  postStatus={postStatus}
                  isStatusPending={isPending}
                  onToggleStatus={togglePostStatus}
                />
              </div>
              <h1 className="text-h1-bold text-layout-header-default">{title}</h1>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-fill-neutral-strong-default">
                {author.profileImageUrl ? (
                  <Image
                    src={author.profileImageUrl}
                    alt={t("profileAlt", { nickname: author.nickname })}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                ) : (
                  <Icon name="UserProfile" size={40} />
                )}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-body1-medium text-layout-header-default">
                  {author.nickname}
                </span>
                <span className="text-body2-regular text-layout-body-default">
                  {t("postCount", { count: formatCount(author.postCount) })} &middot;{" "}
                  {t("chatCount", { count: formatCount(author.chatCount) })}
                </span>
              </div>
            </div>

            <p className="whitespace-pre-line text-body1-regular text-layout-header-default">
              {content}
            </p>

            <div className="flex items-center gap-2.5 text-body2-medium text-layout-body-default">
              <span className="flex gap-1">
                <span className="font-normal">{t("registered")}</span>
                {/* 경과 시간은 서버와 브라우저가 그리는 시각이 달라 분 단위 경계에서 어긋날 수 있어 경고를 끈다. */}
                <time dateTime={createdAt} className="font-semibold" suppressHydrationWarning>
                  {formatDate(createdAt)}
                </time>
              </span>
              <span aria-hidden="true">&middot;</span>
              {counts.map(({ icon, label }) => (
                <span key={icon} className="flex items-center gap-1">
                  <Icon name={icon} size={16} className="text-labelsVibrant-quaternary" />
                  {label}
                </span>
              ))}
            </div>

            <PostItemDetails postType={postType} address={post.address} lostDate={post.lostDate} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52px] bg-gradient-to-b from-white/0 to-white opacity-90" />
      </div>

      <PostChatButton />
    </div>
  );
};

export default PostInformation;
