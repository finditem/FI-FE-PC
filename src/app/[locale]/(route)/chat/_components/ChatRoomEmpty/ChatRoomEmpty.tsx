import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 채팅방을 고르기 전 채팅 화면 오른쪽에 보여 주는 안내입니다.
 *
 * @remarks
 * - 아이콘은 목록이 비었을 때 쓰는 `ChatListEmpty`를 회색으로 바꾼 `ChatSelectEmpty`입니다. SVG에 그림자 여백이 있어 글자와의 간격을 Figma(20px)보다 줄였습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomEmpty />
 * ```
 */
const ChatRoomEmpty = () => {
  const t = useTranslations("ChatRoomEmpty");

  return (
    <div className="h-full flex-1 gap-2.5 bg-flatGray-25 flex-col-center">
      <Icon name="ChatSelectEmpty" width={102} height={91} />
      <div className="gap-2 text-center flex-col-center">
        <p className="text-h2-bold text-labelsVibrant-primary">{t("title")}</p>
        <p className="whitespace-pre-line text-body2-regular text-labelsVibrant-secondary">
          {t("description")}
        </p>
      </div>
    </div>
  );
};

export default ChatRoomEmpty;
