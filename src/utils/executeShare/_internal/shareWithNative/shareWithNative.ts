import { MetaDataItemWithLink } from "@/types/MetaDataType";

/**
 * Web Share API로 브라우저·OS의 공유 창을 엽니다.
 *
 * @remarks
 * - `navigator.share`를 지원하지 않는 브라우저에서는 아무 일도 하지 않습니다.
 * - 사용자가 공유 창을 닫으면(`AbortError`) 오류로 보지 않습니다.
 *
 * @param metaData - 공유할 제목, 요약, 링크
 *
 * @author jikwon
 */
export const shareWithNative = async (metaData: Omit<MetaDataItemWithLink, "thumbnailUrl">) => {
  if (!navigator.share) return;

  const { title, summary, link } = metaData;

  try {
    await navigator.share({ title, text: summary, url: link });
  } catch {
    // 사용자가 공유 창을 닫은 경우도 여기로 오므로 따로 알리지 않는다.
  }
};
