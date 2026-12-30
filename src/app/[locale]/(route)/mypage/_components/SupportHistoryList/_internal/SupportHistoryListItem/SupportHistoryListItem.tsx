import { useTranslations } from "next-intl";
import { Chip, ListItemImage } from "@/components";
import type { ChipType } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import type {
  SupportHistoryRecord,
  SupportPostStatus,
} from "../../../../_types/SupportHistoryTypes";

const POST_STATUS_CHIP_TYPE: Record<SupportPostStatus, ChipType> = {
  LOST: "lost",
  FOUND: "brandSubtle",
  RETURNED: "toast",
};

const TEXT_STYLE = "u-ellipsis text-neutral-strong-default";

interface SupportHistoryListItemProps {
  /** 그릴 신고나 문의 한 건 */
  record: SupportHistoryRecord;
  /** 번역된 처리 상태 문구 */
  statusLabel: string;
  /** 눌렀을 때 옮겨 갈 상세 화면 주소 */
  href: string;
}

/**
 * 내 신고 내역과 내 문의 내역의 목록 한 줄입니다. Figma `List Container`(3923:38017)를 따릅니다.
 *
 * @remarks
 * - 한 줄 전체가 상세 화면으로 가는 링크입니다. 제목과 내용은 한 줄을 넘으면 말줄임합니다.
 * - 게시글 상태 칩은 `postStatus`가 있을 때만, 오른쪽 사진 칸은 `image`가 있을 때만 그립니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <SupportHistoryListItem record={record} statusLabel="접수" href="/mypage/reports/1" />
 * ```
 */
const SupportHistoryListItem = ({ record, statusLabel, href }: SupportHistoryListItemProps) => {
  const t = useTranslations("MyPageSupportHistoryList");
  const { postStatus, title, createdAt, content, image } = record;

  return (
    <Link
      href={href}
      className="flex min-h-[169px] items-center gap-2 border-b-[0.5px] border-divider-default px-5 pb-[29px] pt-[30px]"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex gap-2">
          {postStatus && (
            <Chip label={t(`postStatus.${postStatus}`)} type={POST_STATUS_CHIP_TYPE[postStatus]} />
          )}
          <Chip label={statusLabel} type="neutralStrong" />
        </div>

        <div className="flex flex-col gap-1">
          <p className={cn("text-h3-semibold", TEXT_STYLE)}>{title}</p>
          <time dateTime={createdAt} className="text-body2-regular text-neutral-strong-default">
            {createdAt.slice(0, 10).replaceAll("-", ".")}
          </time>
        </div>

        <p className={cn("text-body2-medium", TEXT_STYLE)}>{content}</p>
      </div>

      {image && (
        <ListItemImage
          src={image.url}
          alt={t("imageAlt")}
          category={image.category}
          imageCount={image.count}
        />
      )}
    </Link>
  );
};

export default SupportHistoryListItem;
