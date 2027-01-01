import { useTranslations } from "next-intl";
import { formatPostDate } from "../../_utils/formatPostDate/formatPostDate";

/**
 * 게시글 등록 시각을 지금 로케일의 경과 시간 라벨로 만드는 훅입니다. FI-FE `useFormatPostDate`를 따릅니다.
 *
 * @remarks
 * - 구간 규칙은 `formatPostDate`에 있고 이 훅은 `PostInformation` 네임스페이스의 문구만 넘깁니다.
 * - 영어 문구는 ICU plural로 단수(`1 day ago`)와 복수(`6 days ago`)를 나눕니다.
 *
 * @returns 날짜 문자열을 받아 경과 시간 라벨을 돌려주는 함수
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const formatDate = useFormatPostDate();
 * formatDate(post.createdAt); // 결과: "6일 전" 또는 "6 days ago"
 * ```
 */
export const useFormatPostDate = () => {
  const t = useTranslations("PostInformation");

  return (date: string) =>
    formatPostDate(date, {
      minutesAgo: (count) => t("minutesAgo", { count }),
      hoursAgo: (count) => t("hoursAgo", { count }),
      daysAgo: (count) => t("daysAgo", { count }),
      weeksAgo: (count) => t("weeksAgo", { count }),
      monthsAgo: (count) => t("monthsAgo", { count }),
      yearsAgo: (count) => t("yearsAgo", { count }),
    });
};
