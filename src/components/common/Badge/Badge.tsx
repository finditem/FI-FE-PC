import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import { BADGE_ICON, BADGE_TEXT_BG } from "./BadgeTypes";
import type { BadgeType, BadgeVariant } from "./BadgeTypes";
import Icon from "../Icon/Icon";

/**
 * 신규 게시글과 인기 게시글을 표시하는 NEW/HOT 뱃지입니다. Figma Information 섹션의 NEW/HOT 컴포넌트를 따릅니다.
 *
 * @remarks
 * - 게시글 제목 앞에 둡니다. 신규 게시글이면 `new`, 인기 게시글이면 `hot`을 씁니다.
 * - `type="icon"`은 14px 원형 아이콘이고, `type="text"`는 NEW·HOT 글자가 들어간 알약 모양입니다.
 * - 스크린 리더에는 화면의 글자 대신 "새 글", "인기 글"처럼 뜻을 읽어 줍니다.
 *
 * @author suhyeon
 */

interface BadgeProps {
  /** 뱃지 종류 */
  variant: BadgeVariant;
  /** 뱃지 모양 (default: "icon") */
  type?: BadgeType;
  /** 추가 클래스 */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <Badge variant="new" />
 * <Badge variant="hot" type="text" />
 * ```
 */

const Badge = ({ variant, type = "icon", className }: BadgeProps) => {
  const t = useTranslations("Badge");

  if (type === "icon") {
    return (
      <Icon
        name={BADGE_ICON[variant]}
        size={14}
        title={t(`label.${variant}`)}
        className={cn("shrink-0", className)}
      />
    );
  }

  return (
    <span
      className={cn(
        "inline-flex h-[21px] shrink-0 items-center rounded-full px-2 text-caption2-medium text-white",
        BADGE_TEXT_BG[variant],
        className
      )}
    >
      <span aria-hidden="true">{t(`text.${variant}`)}</span>
      <span className="sr-only">{t(`label.${variant}`)}</span>
    </span>
  );
};

export default Badge;
