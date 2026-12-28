import { MetaDataItemWithLink, ObjectType, ShareId } from "@/types/MetaDataType";
import { ToastType } from "@/types/ToastTypes";
import { shareWithCopyUrl, shareWithKakao, shareWithNative } from "./_internal";

/**
 * 공유 방식(`id`)에 따라 알맞은 공유 함수를 실행합니다. FI-FE `executeShare`를 옮겼습니다.
 *
 * @remarks
 * - `"kakao"`: 카카오 공유 SDK를 사용합니다.
 * - `"native"`: Web Share API를 사용합니다.
 * - `"copy"`: 링크를 클립보드에 복사하고 결과를 토스트로 알립니다.
 *
 * @author jikwon
 */

interface ExecuteShareProps {
  /** 공유 방식 식별자 */
  id: ShareId;
  /** 공유에 사용할 메타데이터 (링크, 제목 등) */
  metaData: MetaDataItemWithLink;
  /** 카카오 공유 템플릿 */
  objectType: ObjectType;
  /** 링크 복사 결과를 알릴 `useToast`의 `addToast` */
  addToast: (message: string, type: ToastType) => void;
  /** 링크 복사 성공·실패 토스트 문구 */
  copyMessages: { success: string; error: string };
  /** 카카오 공유 카드의 웹으로 보기 버튼 문구 */
  kakaoWebViewButtonLabel: string;
}

/**
 * @example
 * ```ts
 * executeShare({
 *   id: "copy",
 *   metaData,
 *   objectType: "feed",
 *   addToast,
 *   copyMessages: { success: t("copySuccess"), error: t("copyError") },
 *   kakaoWebViewButtonLabel: t("kakaoWebViewButton"),
 * });
 * ```
 */

export const executeShare = ({
  id,
  metaData,
  objectType,
  addToast,
  copyMessages,
  kakaoWebViewButtonLabel,
}: ExecuteShareProps) => {
  switch (id) {
    case "kakao":
      shareWithKakao(metaData, objectType, kakaoWebViewButtonLabel);
      break;
    case "native":
      shareWithNative(metaData);
      break;
    case "copy":
      shareWithCopyUrl(metaData.link, addToast, copyMessages);
      break;
  }
};
