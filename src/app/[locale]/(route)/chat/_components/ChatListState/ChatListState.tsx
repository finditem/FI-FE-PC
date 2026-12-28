import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/** 빈 화면 제목과 로딩 문구가 함께 쓰는 글자 모양. */
const TITLE_CLASS_NAME = "text-h2-bold text-labelsVibrant-primary";

/**
 * 채팅 목록 자리에 채팅방 대신 그리는 안내입니다. 빈 화면과 로딩 중 두 가지가 있습니다.
 *
 * @remarks
 * - Figma 빈 화면과 로딩 중 시안 모두 안내 가운데가 패널 위에서 410px에 옵니다. 목록 시작 위치(144px)에서 105px 내린 323px 틀(Figma `Empty State`) 가운데에 그려 두 안내의 위치를 맞춥니다.
 * - `empty`는 아이콘, "아직 채팅 내역이 없어요", 설명을 그립니다. 아이콘 SVG에 그림자 여백이 있어 `ChatRoomEmpty`처럼 글자와의 간격을 Figma(20px)보다 줄였습니다.
 * - `loading`은 회전하는 로딩 아이콘과 "채팅 목록 불러오는 중..."을 그리고, `role="status"`로 읽힙니다.
 *
 * @param variant - 보여 줄 안내 종류
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatListState variant="empty" />
 * <ChatListState variant="loading" />
 * ```
 */
const ChatListState = ({ variant }: { variant: "empty" | "loading" }) => {
  const t = useTranslations("ChatListState");

  return (
    <div className="mt-[105px] h-[323px] shrink-0 flex-col-center">
      {variant === "empty" ? (
        <div className="gap-2.5 flex-col-center">
          <Icon name="ChatListEmpty" width={102} height={91} />
          <div className="gap-2 text-center flex-col-center">
            <p className={TITLE_CLASS_NAME}>{t("emptyTitle")}</p>
            <p className="text-body2-regular text-labelsVibrant-secondary">
              {t("emptyDescription")}
            </p>
          </div>
        </div>
      ) : (
        <div role="status" className="gap-5 flex-col-center">
          <Icon name="Loading" size={30} className="animate-spin" />
          <p className={TITLE_CLASS_NAME}>{t("loading")}</p>
        </div>
      )}
    </div>
  );
};

export default ChatListState;
