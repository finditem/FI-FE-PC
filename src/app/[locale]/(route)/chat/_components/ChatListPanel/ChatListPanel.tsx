import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import ChatListItem from "../ChatListItem/ChatListItem";
import type { ChatRoom } from "../../_types/ChatRoom";

/**
 * 채팅 화면 왼쪽 440px 패널입니다. 제목, 필터 칩, 채팅방 목록을 위에서부터 쌓습니다.
 *
 * @remarks
 * - 필터 칩은 공통 `Filter` small 크기로 그립니다. 지역 선택은 위치 아이콘을 앞에, 정렬과 발견/분실은 펼침 화살표를 뒤에 둡니다.
 * - 채팅방 목록만 패널 안에서 세로로 스크롤되고, 제목과 필터 칩은 위에 고정됩니다.
 *
 * @param rooms - 보여 줄 채팅방 목록
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatListPanel rooms={rooms} />
 * ```
 */
const ChatListPanel = ({ rooms }: { rooms: readonly ChatRoom[] }) => {
  const t = useTranslations("ChatListPanel");

  return (
    <section
      aria-labelledby="chat-list-title"
      className="flex h-full w-[440px] shrink-0 flex-col border-r border-divider-default bg-white"
    >
      <div className="flex flex-col gap-6 px-10 pb-2 pt-10">
        <h1 id="chat-list-title" className="text-title3-bold text-labelsVibrant-primary">
          {t("title")}
        </h1>

        {/* TODO(수현): 채팅 필터 모달을 퍼블리싱할 때 칩을 누르면 모달을 열고, 고른 값으로 칩 문구를 바꾼다. */}
        <div className="flex gap-2">
          <Filter
            size="small"
            ariaLabel={t("region")}
            onSelected={false}
            icon={{ name: "Location" }}
          >
            {t("region")}
          </Filter>
          <Filter
            size="small"
            ariaLabel={t("sort")}
            onSelected={false}
            icon={{ name: "CaretDown" }}
            iconPosition="trailing"
          >
            {t("sortLatest")}
          </Filter>
          <Filter
            size="small"
            ariaLabel={t("type")}
            onSelected={false}
            icon={{ name: "CaretDown" }}
            iconPosition="trailing"
          >
            {t("type")}
          </Filter>
        </div>
      </div>

      <ul aria-label={t("listLabel")} className="min-h-0 flex-1 overflow-y-auto pc-scrollbar">
        {rooms.map((room) => (
          <ChatListItem key={room.roomId} room={room} />
        ))}
      </ul>
    </section>
  );
};

export default ChatListPanel;
