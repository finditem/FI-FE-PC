import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon, ListItemImage } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import type { ChatRoom } from "../../_types/ChatRoom";
import ChatRoomMenu from "./_internal/ChatRoomMenu/ChatRoomMenu";

/** 게시글 줄 칩의 공통 모양. Figma 높이 18px, 모서리 4px, 글자 10px SemiBold를 따른다. */
const POST_CHIP_CLASS_NAME = "h-[18px] shrink-0 rounded text-caption2-semibold flex-center";

/** 게시글 종류 칩의 배경과 글자색. Figma 분실(주황)과 발견(파랑) 칩을 따른다. */
const POST_TYPE_CHIP_CLASS_NAME = {
  LOST: "bg-fill-accent-lostBtn text-accent-lostItem",
  FOUND: "bg-fill-accent-foundItem text-accent-foundItem",
} as const;

/**
 * 채팅방 맨 위의 상대 프로필 줄과 게시글 정보 줄입니다. Figma `채팅 상대 프로필 헤더` 두 칸을 따릅니다.
 *
 * @remarks
 * - 위 줄(72px)에는 상대 프로필(40px)과 닉네임, 오른쪽 끝에 더보기 메뉴(`ChatRoomMenu`)를 둡니다. 프로필 사진이 없으면 회색 원 안에 기본 프로필 아이콘을 그립니다.
 * - 상대가 탈퇴했으면 닉네임 대신 '탈퇴한 회원'을 보여 줍니다.
 * - 아래 줄(65px)에는 게시글 썸네일(40px), 분실/발견 칩, 제목, 주소를 두고, 누르면 게시글 상세로 이동합니다.
 * - 게시글이 찾았음 상태(`postStatus`가 `FOUND`)면 Figma `FNC-036_채팅_입력_찾았음_PC`대로 분실/발견 칩 뒤에 회색 '되찾음' 칩을 붙입니다.
 *
 * @param room - 열려 있는 채팅방 값
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomHeader room={room} />
 * ```
 */
const ChatRoomHeader = ({ room }: { room: ChatRoom }) => {
  const t = useTranslations("ChatRoomHeader");
  const { contactUser, postInfo } = room;

  return (
    <header className="shrink-0 bg-white">
      <div className="flex h-[72px] items-center justify-between border-b border-divider-default px-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-flatGray-25 flex-center">
            {contactUser.profileImageUrl ? (
              <Image
                src={contactUser.profileImageUrl}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            ) : (
              <Icon name="ChatProfileDefault" size={24} />
            )}
          </span>
          <h2 className="truncate text-body1-semibold text-neutral-strong-default">
            {contactUser.withdrawn ? t("withdrawnUser") : contactUser.nickname}
          </h2>
        </div>
        <ChatRoomMenu canMarkFound={postInfo.isMine} />
      </div>

      <Link
        href={`/list/${postInfo.postId}`}
        className="flex items-center gap-3 border-b border-divider-default px-4 py-3"
      >
        <span className="shrink-0">
          <ListItemImage
            src={postInfo.thumbnailUrl}
            alt=""
            category={postInfo.category}
            size={40}
            className="!rounded"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-2.5">
            <span
              className={cn(
                POST_CHIP_CLASS_NAME,
                "w-10",
                POST_TYPE_CHIP_CLASS_NAME[postInfo.postType]
              )}
            >
              {t(`postType.${postInfo.postType}`)}
            </span>
            {postInfo.postStatus === "FOUND" && (
              <span className={cn(POST_CHIP_CLASS_NAME, "bg-toast px-1 text-white")}>
                {t("recovered")}
              </span>
            )}
            <span className="truncate text-body1-semibold text-layout-header-default">
              {postInfo.title}
            </span>
          </span>
          <span className="truncate text-caption1-medium text-layout-body-default">
            {postInfo.address}
          </span>
        </span>
      </Link>
    </header>
  );
};

export default ChatRoomHeader;
