import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon, ListItemImage } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import formatChatSentAt from "../../_utils/formatChatSentAt/formatChatSentAt";
import type { ChatRoom } from "../../_types/ChatRoom";

/** 안 읽은 메시지 수 배지에 보여 줄 최대 숫자. 넘으면 `99+`로 줄인다. */
const MAX_UNREAD_COUNT = 99;

/**
 * 채팅 목록의 채팅방 한 줄입니다. Figma `Chat list` 컴포넌트를 따릅니다.
 *
 * @remarks
 * - 게시글 썸네일(50px) 왼쪽 위에 상대 프로필(26px, 흰 테두리)을 겹쳐 그립니다. 프로필 사진이 없으면 기본 프로필 아이콘을 씁니다.
 * - 안 읽은 메시지가 있으면 닉네임 오른쪽에 초록 배지로 수를 보여 주고, 99개를 넘으면 `99+`로 줄입니다.
 * - 상대가 탈퇴했으면 닉네임 대신 '탈퇴한 회원'을, 마지막 메시지가 사진이면 메시지 대신 '사진'을 보여 줍니다.
 * - 마우스를 올리면 FI-FE 채팅 목록처럼 배경이 연한 회색이 됩니다. Figma에는 hover 상태가 없습니다.
 * - 오른쪽에 열려 있는 채팅방이면 Figma처럼 배경을 같은 연한 회색으로 두고 `aria-current`로 알립니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @param room - 채팅방 값
 * @param isSelected - 오른쪽에 열려 있는 채팅방인지 여부 (default: false)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ul>
 *   <ChatListItem room={room} isSelected />
 * </ul>
 * ```
 */
const ChatListItem = ({ room, isSelected = false }: { room: ChatRoom; isSelected?: boolean }) => {
  const t = useTranslations("ChatListItem");
  const {
    roomId,
    contactUser,
    postInfo,
    messageType,
    lastMessage,
    lastMessageSentAt,
    unreadCount,
  } = room;

  const nickname = contactUser.withdrawn ? t("withdrawnUser") : contactUser.nickname;
  const message = messageType === "IMAGE" ? t("imageMessage") : (lastMessage ?? "");
  const sentAt = lastMessageSentAt && formatChatSentAt(lastMessageSentAt);

  return (
    <li className="border-b border-divider-default">
      <Link
        href={{ pathname: "/chat", query: { roomId } }}
        aria-current={isSelected ? "page" : undefined}
        className={cn(
          "flex items-center gap-3 px-10 py-5 outline-none transition-colors hover:bg-flatGray-25 focus-visible:bg-flatGray-25",
          isSelected && "bg-flatGray-25"
        )}
      >
        <span className="relative size-[58px] shrink-0" aria-hidden="true">
          {/* ListItemImage가 자체 `relative`를 가져 `absolute`를 덮으므로, 감싸는 span으로 오른쪽 아래에 붙인다. */}
          <span className="absolute bottom-0 right-0">
            <ListItemImage
              src={postInfo.thumbnailUrl}
              alt=""
              category={postInfo.category}
              size={50}
              className="!rounded"
            />
          </span>
          <span className="absolute left-0 top-0 size-[26px] overflow-hidden rounded-full outline outline-[1.5px] -outline-offset-[1.5px] outline-white">
            {contactUser.profileImageUrl ? (
              <Image
                src={contactUser.profileImageUrl}
                alt=""
                fill
                sizes="26px"
                className="object-cover"
              />
            ) : (
              <Icon name="UserProfile" size={26} />
            )}
          </span>
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-h3-semibold text-layout-header-default">{nickname}</span>
            {unreadCount > 0 && (
              <span className="h-4 min-w-4 shrink-0 rounded-full bg-flatGreen-500 px-1 text-caption2-semibold text-white flex-center">
                <span className="sr-only">{t("unreadLabel")}</span>
                {unreadCount > MAX_UNREAD_COUNT ? `${MAX_UNREAD_COUNT}+` : unreadCount}
              </span>
            )}
          </span>
          <span className="flex min-w-0 text-caption1-medium text-layout-body-default">
            <span className="truncate">{postInfo.address}</span>
            {sentAt && lastMessageSentAt && (
              // 상대 시각은 서버에서 그린 시점과 브라우저에서 다시 그린 시점이 달라 문구가 어긋날 수 있다.
              <time
                dateTime={lastMessageSentAt}
                suppressHydrationWarning
                className="shrink-0 before:mx-1 before:content-['·']"
              >
                {sentAt.key === "date" ? sentAt.value : t(sentAt.key, sentAt)}
              </time>
            )}
          </span>
          <span className="truncate text-body2-medium text-layout-header-default">{message}</span>
        </span>
      </Link>
    </li>
  );
};

export default ChatListItem;
