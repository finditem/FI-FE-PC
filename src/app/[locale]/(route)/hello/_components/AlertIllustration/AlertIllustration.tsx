import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

// 뒤에 놓인 카드부터 그린다. 뒤 카드의 크기와 글자는 앞 카드를 0.88배로 줄인 시안 값이다.
const CARDS = [
  {
    name: "favorite",
    icon: "AlertStar",
    iconSize: 13.2,
    card: "absolute left-[19px] top-[68px] h-[75.7px] w-[280px] gap-[10.6px] rounded-[8.8px] p-[17.6px] text-[12.33px] opacity-50",
    circle: "size-[26.4px] bg-notificationYellow",
    lines: "gap-[3.5px]",
    hasTime: false,
  },
  {
    name: "category",
    icon: "AlertItem",
    iconSize: 15,
    card: "relative h-[86px] w-[318px] gap-3 rounded-[10px] p-5 text-[14px]",
    circle: "size-[30px] bg-notificationBlue",
    lines: "gap-1",
    hasTime: true,
  },
] as const;

/**
 * 서비스 소개의 알림 그림입니다. 카테고리 알림 카드 뒤에 즐겨찾기 알림 카드가 반투명하게 겹칩니다.
 *
 * @remarks
 * - 실제 알림이 아닌 예시라 카드마다 `role="img"`와 설명을 붙여, 스크린 리더가 카드 안 글자 대신 설명을 읽습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <AlertIllustration />
 * ```
 */
const AlertIllustration = () => {
  const t = useTranslations("HelloAlertIllustration");
  const highlight = (chunks: ReactNode) => (
    <span className="text-brand-normal-default">{chunks}</span>
  );

  return (
    <div className="relative h-36 w-[318px]">
      {CARDS.map(({ name, icon, iconSize, card, circle, lines, hasTime }) => (
        <div
          key={name}
          role="img"
          aria-label={t(`${name}Alt`)}
          className={cn("flex bg-white leading-[1.4] text-neutral-strong-default", card)}
        >
          <span className={cn("shrink-0 rounded-full flex-center", circle)}>
            <Icon name={icon} size={iconSize} className="text-white" />
          </span>
          <div className={cn("flex min-w-0 flex-1 flex-col", lines)}>
            <div className="flex items-center justify-between">
              <p className="truncate font-medium">{t.rich(`${name}Title`, { highlight })}</p>
              {hasTime && (
                <span className="shrink-0 text-caption1-regular text-layout-body-default">
                  {t("time")}
                </span>
              )}
            </div>
            <p className="truncate">{t(`${name}Body`)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertIllustration;
