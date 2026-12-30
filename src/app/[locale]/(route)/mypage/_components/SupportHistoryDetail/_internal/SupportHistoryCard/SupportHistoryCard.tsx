import { useTranslations } from "next-intl";
import { Chip, ListItemImage } from "@/components";
import type { SupportHistoryRecord } from "../../../../_types/SupportHistoryTypes";

/**
 * 신고하거나 문의한 내용을 보여 주는 카드입니다. Figma `card`(22758:236724)의 흰색 변형을 따릅니다.
 *
 * @remarks
 * - 오른쪽 사진은 `image`가 있을 때만 그리고, 없으면 글이 카드 너비를 모두 씁니다.
 * - 본문은 줄바꿈을 살려 전부 보여 주고, 카드 높이가 본문을 따라 늘어납니다.
 *
 * @param record - 신고나 문의 한 건
 * @param statusLabel - 번역된 처리 상태 문구
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <SupportHistoryCard record={record} statusLabel={t("status.PENDING")} />
 * ```
 */
const SupportHistoryCard = ({
  record,
  statusLabel,
}: {
  record: SupportHistoryRecord;
  statusLabel: string;
}) => {
  const t = useTranslations("MyPageSupportHistoryDetail");
  const { title, createdAt, content, image } = record;

  return (
    // Figma는 테두리를 안쪽에 그리므로 여백에서 테두리 두께를 뺐다.
    <article className="flex gap-[68px] rounded-2xl border-[0.5px] border-divider-default bg-white px-[19px] py-[29px] shadow-[0_0_12px_rgba(0,0,0,0.04)]">
      <div className="flex min-w-0 flex-1 flex-col items-start">
        <Chip label={statusLabel} />
        <h3 className="mt-3.5 break-words text-h2-bold text-layout-header-default">{title}</h3>
        <time dateTime={createdAt} className="mt-1 text-body2-regular text-layout-body-default">
          {createdAt.slice(0, 10).replaceAll("-", ".")}
        </time>
        <p className="mt-6 whitespace-pre-line break-words text-body1-regular text-layout-header-default">
          {content}
        </p>
      </div>

      {image && (
        // 공통 썸네일은 모서리가 10px이라, 시안의 14.7px로 한 번 더 자른다.
        <div className="size-[132px] shrink-0 overflow-hidden rounded-[14.7px]">
          <ListItemImage src={image.url} alt={t("imageAlt")} category={image.category} size={132} />
        </div>
      )}
    </article>
  );
};

export default SupportHistoryCard;
