"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import { useToast } from "@/context/ToastContext";
import { CHAT_FILTER_DEFAULTS } from "../../_constants/CHAT_CONST";
import filterChatRooms from "../../_utils/filterChatRooms/filterChatRooms";
import type { ChatFilters } from "../../_types/ChatFilter";
import type { ChatRoom } from "../../_types/ChatRoom";
import ChatFilterModal from "../ChatFilterModal/ChatFilterModal";
import ChatListItem from "../ChatListItem/ChatListItem";
import ChatListState from "../ChatListState/ChatListState";

interface ChatListPanelProps {
  /** 보여 줄 채팅방 목록 */
  rooms: readonly ChatRoom[];
  /** 채팅 목록을 불러오는 중인지 여부 (default: false) */
  isLoading?: boolean;
  /** 채팅 목록을 불러오지 못했는지 여부 (default: false) */
  isError?: boolean;
  /** 오른쪽에 열려 있는 채팅방 id. 목록에서 그 채팅방을 선택 상태로 그립니다. */
  selectedRoomId?: number;
}

/**
 * 채팅 화면 왼쪽 440px 패널입니다. 제목, 필터 칩, 채팅방 목록을 위에서부터 쌓습니다.
 *
 * @remarks
 * - 필터 칩은 공통 `Filter` small 크기로 그립니다. 지역 선택은 위치 아이콘을 앞에, 정렬과 발견/분실은 펼침 화살표를 뒤에 둡니다.
 * - 어느 칩을 눌러도 같은 `ChatFilterModal`을 엽니다.
 * - 기본값과 다르게 적용한 칩은 선택 상태(짙은 회색)로 바꾸고, 칩 문구를 고른 지역·정렬·발견/분실로 바꿉니다. 정렬과 발견/분실 칩의 화살표는 위를 향합니다.
 * - 채팅방 목록만 패널 안에서 세로로 스크롤되고, 제목과 필터 칩은 위에 고정됩니다.
 * - 불러오는 중이면 목록 자리에 로딩 안내를, 보여 줄 채팅방이 없으면 빈 화면 안내를 그립니다. 필터로 걸러 남은 채팅방이 없을 때도 빈 화면 안내를 씁니다.
 * - 불러오지 못하면 빈 화면 안내와 함께 "채팅 목록을 불러오지 못했어요" 토스트를 띄웁니다. 토스트는 `isError`가 켜질 때 한 번만 띄웁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatListPanel rooms={rooms} />
 * <ChatListPanel rooms={[]} isLoading />
 * ```
 */
const ChatListPanel = ({
  rooms,
  isLoading = false,
  isError = false,
  selectedRoomId,
}: ChatListPanelProps) => {
  const t = useTranslations("ChatListPanel");
  const tFilter = useTranslations("ChatFilterModal");
  const [filters, setFilters] = useState(CHAT_FILTER_DEFAULTS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { addToast } = useToast();

  const visibleRooms = filterChatRooms(rooms, filters);
  const isRegionApplied = filters.region !== CHAT_FILTER_DEFAULTS.region;
  const isSortApplied = filters.sort !== CHAT_FILTER_DEFAULTS.sort;
  const isTypeApplied = filters.type !== CHAT_FILTER_DEFAULTS.type;

  // 개발 모드의 Strict Mode가 effect를 두 번 돌려도 실패 한 번에 토스트가 하나만 뜨도록 띄운 여부를 기억한다.
  const hasShownErrorRef = useRef(false);

  useEffect(() => {
    if (!isError) {
      hasShownErrorRef.current = false;
      return;
    }
    if (hasShownErrorRef.current) return;
    hasShownErrorRef.current = true;
    addToast(t("loadFailed"), "error");
  }, [isError, addToast, t]);

  const openFilter = () => setIsFilterOpen(true);
  const closeFilter = () => setIsFilterOpen(false);

  const handleApply = (next: ChatFilters) => {
    setFilters(next);
    closeFilter();
  };

  return (
    <section
      aria-labelledby="chat-list-title"
      className="flex h-full w-[440px] shrink-0 flex-col border-r border-divider-default bg-white"
    >
      <div className="flex flex-col gap-6 px-10 pb-2 pt-10">
        <h1 id="chat-list-title" className="text-title3-bold text-labelsVibrant-primary">
          {t("title")}
        </h1>

        <div className="flex gap-2">
          <Filter
            size="small"
            aria-haspopup="dialog"
            ariaLabel={t("region")}
            onSelected={isRegionApplied}
            icon={{ name: "Location" }}
            rotateIconOnSelected={false}
            onClick={openFilter}
          >
            {isRegionApplied ? filters.region : t("region")}
          </Filter>
          <Filter
            size="small"
            aria-haspopup="dialog"
            ariaLabel={t("sort")}
            onSelected={isSortApplied}
            icon={{ name: "CaretDown" }}
            iconPosition="trailing"
            onClick={openFilter}
          >
            {tFilter(`sort.${filters.sort}`)}
          </Filter>
          <Filter
            size="small"
            aria-haspopup="dialog"
            ariaLabel={t("type")}
            onSelected={isTypeApplied}
            icon={{ name: "CaretDown" }}
            iconPosition="trailing"
            onClick={openFilter}
          >
            {isTypeApplied ? tFilter(`type.${filters.type}`) : t("type")}
          </Filter>
        </div>
      </div>

      {isLoading ? (
        <ChatListState variant="loading" />
      ) : visibleRooms.length === 0 ? (
        <ChatListState variant="empty" />
      ) : (
        <ul aria-label={t("listLabel")} className="min-h-0 flex-1 overflow-y-auto pc-scrollbar">
          {visibleRooms.map((room) => (
            <ChatListItem
              key={room.roomId}
              room={room}
              isSelected={room.roomId === selectedRoomId}
            />
          ))}
        </ul>
      )}

      {isFilterOpen && (
        <ChatFilterModal value={filters} onApply={handleApply} onClose={closeFilter} />
      )}
    </section>
  );
};

export default ChatListPanel;
