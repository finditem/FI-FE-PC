import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import formatChatTime from "../../../../_utils/formatChatTime/formatChatTime";
import type { ChatMessage } from "../../../../_types/ChatMessage";
import ChatImageGroup from "../ChatImageGroup/ChatImageGroup";

/**
 * 채팅방 메시지 한 줄입니다. 말풍선 옆에 번역 버튼과 보낸 시각을 세로로 쌓습니다. FI-FE `ChatBox`를 따릅니다.
 *
 * @remarks
 * - 내 메시지는 오른쪽에 초록 말풍선으로, 상대 메시지는 왼쪽에 흰 말풍선으로 그립니다. 번역 버튼과 시각은 말풍선 안쪽(가운데 쪽)에 붙고 아래에 맞춥니다.
 * - 말풍선은 Figma 360px까지 늘어나고, 넘으면 줄을 바꿉니다. Figma는 짧은 메시지도 360px로 그렸지만 FI-FE처럼 글자 길이에 맞춥니다.
 * - 사진 메시지는 말풍선 대신 `ChatImageGroup`으로 그리고, 번역 버튼 없이 보낸 시각만 사진에서 8px 띄워 둡니다. 올라가는 중이면 시각을 숨기고, 실패하면 시각 자리에 '전송실패'를 빨간 글자로 보여 줍니다.
 * - 번역 버튼 배경(#ebe5e5)은 대응하는 토큰이 없어 값을 그대로 씁니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ol`의 자식으로 둡니다.
 *
 * @param message - 메시지 값
 * @param isMine - 내가 보낸 메시지인지 여부
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ol>
 *   <ChatMessageItem message={message} isMine />
 * </ol>
 * ```
 */
const ChatMessageItem = ({ message, isMine }: { message: ChatMessage; isMine: boolean }) => {
  const t = useTranslations("ChatMessageList");

  const isImage = message.messageType === "IMAGE";

  return (
    <li
      className={cn(
        "flex items-end",
        isMine ? "justify-end" : "flex-row-reverse justify-end",
        isImage && "gap-2"
      )}
    >
      <div className={cn("flex shrink-0 flex-col gap-1", !isImage && "w-11 items-center")}>
        {!isImage && (
          // TODO(수현): 메시지 번역 API를 옮길 때 FI-FE `useMessageTranslation`으로 번역문과 원문을 바꿔 보여 준다.
          <button
            type="button"
            aria-label={t("translate")}
            className="size-6 rounded-[10px] bg-[#ebe5e5] flex-center"
          >
            <Icon name="MessageTranslate" size={14} />
          </button>
        )}
        {message.status === "FAILED" ? (
          <p className="whitespace-nowrap text-caption1-medium text-system-warning">
            {t("sendFailed")}
          </p>
        ) : (
          message.status !== "SENDING" && (
            <time
              dateTime={message.createdAt}
              className="text-caption1-medium text-layout-body-default"
            >
              {formatChatTime(message.createdAt)}
            </time>
          )
        )}
      </div>
      {isImage ? (
        <ChatImageGroup message={message} />
      ) : (
        <p
          className={cn(
            "max-w-[360px] whitespace-pre-wrap break-words rounded-[24px] px-4 py-3 text-body2-medium",
            isMine
              ? "rounded-br-none text-brand-subtle-default bg-fill-brand-normal-default"
              : "rounded-bl-none bg-white text-layout-header-default"
          )}
        >
          {message.content}
        </p>
      )}
    </li>
  );
};

export default ChatMessageItem;
