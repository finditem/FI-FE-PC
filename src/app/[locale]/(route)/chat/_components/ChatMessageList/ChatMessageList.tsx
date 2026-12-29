import { Fragment } from "react";
import { useTranslations } from "next-intl";
import getChatDateParts from "../../_utils/getChatDateParts/getChatDateParts";
import type { ChatMessage } from "../../_types/ChatMessage";
import ChatMessageItem from "./_internal/ChatMessageItem/ChatMessageItem";

interface ChatMessageListProps {
  /** 오래된 것부터 정렬된 메시지 목록 */
  messages: readonly ChatMessage[];
  /** 내 사용자 id. 이 id가 보낸 메시지를 오른쪽에 그립니다. */
  myUserId: number;
  /** 마지막 메시지 아래 가운데에 띄울 안내. 상대가 나갔거나 탈퇴한 채팅방에서 씁니다. */
  endNotice?: string;
}

/**
 * 채팅방 메시지 영역입니다. 날짜 구분과 메시지를 위에서부터 16px 간격으로 쌓습니다. Figma `FNC-036_채팅_입력_PC`를 따릅니다.
 *
 * @remarks
 * - 첫 메시지 앞과, 앞 메시지와 보낸 날이 달라질 때마다 `2025. 10. 07 화요일` 같은 날짜 구분을 넣습니다.
 * - 채팅방 헤더와 입력 줄 사이의 남은 높이를 채우고 그 안에서 세로로 스크롤됩니다.
 * - `endNotice`를 넘기면 마지막 메시지 아래에 날짜 구분보다 작은 회색 안내(10px)를 띄웁니다.
 * - 스크롤 영역을 `flex-col-reverse`로 두어, 처음 열 때 스크립트 없이 가장 아래(최근) 메시지가 보이게 합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatMessageList messages={messages} myUserId={myUserId} />
 * <ChatMessageList messages={messages} myUserId={myUserId} endNotice={t("leftNotice")} />
 * ```
 */
const ChatMessageList = ({ messages, myUserId, endNotice }: ChatMessageListProps) => {
  const t = useTranslations("ChatMessageList");

  return (
    <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto pc-scrollbar">
      <ol aria-label={t("label")} className="flex flex-col gap-4 p-6">
        {messages.map((message, index) => {
          const date = getChatDateParts(message.createdAt);
          const isNewDate =
            index === 0 || getChatDateParts(messages[index - 1].createdAt).key !== date.key;

          return (
            <Fragment key={message.messageId}>
              {isNewDate && (
                <li className="flex justify-center">
                  <time
                    dateTime={date.key}
                    className="rounded-3xl bg-toast px-3 py-1 text-caption1-semibold text-white"
                  >
                    {t("date", { ...date, weekday: t(`weekday.${date.weekday}`) })}
                  </time>
                </li>
              )}
              <ChatMessageItem message={message} isMine={message.senderId === myUserId} />
            </Fragment>
          );
        })}
        {endNotice && (
          <li className="flex justify-center">
            <p className="rounded-3xl bg-toast px-2 py-1 text-caption2-semibold text-white">
              {endNotice}
            </p>
          </li>
        )}
      </ol>
    </div>
  );
};

export default ChatMessageList;
