import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 채팅방을 고르기 전 채팅 화면 오른쪽에 보여 주는 안내입니다.
 *
 * @remarks
 * - 채팅방이 없거나 목록을 불러오는 중이면 Figma처럼 안내 없이 회색 배경만 그리도록 `isGuideVisible`을 끕니다.
 * - 아이콘은 목록이 비었을 때 쓰는 `ChatListEmpty`를 회색으로 바꾼 `ChatSelectEmpty`입니다. SVG에 그림자 여백이 있어 글자와의 간격을 Figma(20px)보다 줄였습니다.
 *
 * @param isGuideVisible - 안내 아이콘과 문구를 그릴지 여부 (default: true)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomEmpty />
 * <ChatRoomEmpty isGuideVisible={false} />
 * ```
 */
const ChatRoomEmpty = ({ isGuideVisible = true }: { isGuideVisible?: boolean }) => {
  const t = useTranslations("ChatRoomEmpty");

  if (!isGuideVisible) return <div className="h-full flex-1 bg-flatGray-25" />;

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
