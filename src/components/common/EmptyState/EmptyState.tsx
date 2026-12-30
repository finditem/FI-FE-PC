import { cn } from "@/utils";
import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/Icon";

/**
 * 목록에 보여 줄 내용이 없을 때의 안내입니다. Figma `empty-state`(22564:196176)를 따릅니다.
 *
 * @remarks
 * - 아이콘, 제목, 설명을 가운데 정렬하고 위아래로 146px씩 비웁니다. 설명이 한 줄이면 전체 높이가 442px입니다.
 * - 설명을 두 줄로 나눠야 하면 번역 문구에 줄바꿈(`\n`)을 넣습니다.
 * - 문구는 화면마다 달라 번역된 값을 받습니다. 아이콘은 장식이라 스크린 리더가 읽지 않습니다.
 *
 * @author jikwon
 */

interface EmptyStateProps {
  /** 제목 위에 그릴 아이콘 */
  icon: IconName;
  /** 아이콘 크기(px) (default: 88) */
  iconSize?: number;
  /** 굵은 제목 문구 */
  title: string;
  /** 제목 아래 설명 문구 */
  description: string;
  /** 배치용 클래스 */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <EmptyState icon="NoPosts" title={t("emptyTitle")} description={t("emptyDescription")} />
 * ```
 */
const EmptyState = ({ icon, iconSize = 88, title, description, className }: EmptyStateProps) => (
  <div className={cn("gap-3 py-[146px] text-center flex-col-center", className)}>
    <Icon name={icon} size={iconSize} />
    <div className="flex flex-col gap-2">
      <p className="text-h2-bold text-labelsVibrant-primary">{title}</p>
      <p className="whitespace-pre-line text-body2-regular text-labelsVibrant-secondary">
        {description}
      </p>
    </div>
  </div>
);

export default EmptyState;
