import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";

interface PostItemDetailsProps {
  postType: "LOST" | "FOUND";
  /** 분실·습득 장소 */
  address: string;
  /** 분실·습득일. `YYYY-MM-DD` */
  lostDate: string;
}

/**
 * 게시글 정보 아래의 위치 미리보기와 장소·날짜 칸입니다. Figma 게시글 상세 시안의 `Lost Item Details`를 따릅니다.
 *
 * @remarks
 * - 위쪽 147px은 위치 미리보기 자리이고, 아래에 장소와 날짜를 한 줄씩 둡니다.
 * - 분실 글이면 분실장소·분실일, 발견 글이면 습득장소·습득일로 라벨이 바뀝니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostItemDetails postType="LOST" address="서울특별시 00구 00동" lostDate="2026-07-22" />
 * ```
 */
const PostItemDetails = ({ postType, address, lostDate }: PostItemDetailsProps) => {
  const t = useTranslations("PostInformation");
  const labelType = postType === "LOST" ? "lost" : "found";

  const rows = [
    { icon: "Location", label: t(`${labelType}Location`), value: address, hasChevron: true },
    {
      icon: "Calendar",
      label: t(`${labelType}Date`),
      value: <time dateTime={lostDate}>{lostDate.replaceAll("-", ".")}</time>,
      hasChevron: false,
    },
  ] as const;

  return (
    <div className="overflow-hidden rounded-[10px] border border-flatGray-50">
      <div className="h-[147px] bg-fill-neutral-strong-default" />

      <dl>
        {rows.map(({ icon, label, value, hasChevron }) => (
          <div key={icon} className="flex h-14 items-center justify-between px-2">
            <dt className="flex items-center gap-1 text-body2-medium text-layout-body-default">
              <Icon name={icon} size={16} className="text-labelsVibrant-quaternary" />
              {label}
            </dt>
            <dd className="flex items-center gap-1 text-body2-semibold text-neutral-strong-default">
              {value}
              {hasChevron && <Icon name="ChevronRight" size={18} />}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default PostItemDetails;
