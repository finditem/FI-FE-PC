import { MetaDataItemWithLink, ObjectType } from "@/types/MetaDataType";

/** 카카오 JavaScript SDK에서 공유에 쓰는 부분만 적은 타입입니다. */
interface KakaoSdk {
  init: (key: string) => void;
  isInitialized?: () => boolean;
  Share?: { sendDefault: (settings: Record<string, unknown>) => void };
}

const DEFAULT_SHARE_IMAGE =
  "https://fmi-project-s3-bucket.s3.ap-northeast-2.amazonaws.com/9e619169-f_default-share.png";

const getKakao = () => {
  const Kakao = (window as Window & { Kakao?: KakaoSdk }).Kakao;
  const key = process.env.NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY;
  if (!Kakao || !key) return null;

  if (!Kakao.isInitialized?.()) {
    Kakao.init(key);
  }

  return Kakao;
};

/**
 * 카카오톡 공유 창을 엽니다.
 *
 * @remarks
 * - `[locale]/layout.tsx`에서 불러오는 카카오 SDK와 `NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY`가 있어야 합니다. 둘 중 하나라도 없으면 아무 일도 하지 않습니다.
 * - `location` 템플릿은 주소를 함께 보내 카카오톡에서 지도 미리보기를 보여 줍니다.
 * - 썸네일이 없으면 찾길 기본 공유 이미지를 씁니다.
 *
 * @param data - 공유할 메타데이터
 * @param objectType - 카카오 공유 템플릿
 * @param webViewButtonLabel - 공유 카드의 웹으로 보기 버튼 문구
 *
 * @author jikwon
 */
export const shareWithKakao = (
  data: MetaDataItemWithLink,
  objectType: ObjectType,
  webViewButtonLabel: string
) => {
  const sendDefault = getKakao()?.Share?.sendDefault;
  if (!sendDefault) return;

  const link = { mobileWebUrl: data.link, webUrl: data.link };

  sendDefault({
    objectType,
    ...(objectType === "location" && { address: data.address, addressTitle: data.title }),
    content: {
      title: data.title,
      description: data.summary,
      imageUrl: data.thumbnailUrl || DEFAULT_SHARE_IMAGE,
      link,
    },
    social: {
      likeCount: data.likeCount,
      commentCount: data.commentCount,
      viewCount: data.viewCount,
    },
    buttons: [{ title: webViewButtonLabel, link }],
  });
};
