import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

/**
 * 마지막으로 로그인한 방식의 버튼 위에 띄우는 "최근 로그인" 말풍선입니다.
 *
 * @remarks
 * - `position: relative`인 부모 안에 절대 위치로 놓입니다. 위치는 `className`으로 정합니다.
 * - 말풍선 그림은 그림자 여백을 포함해 본체(82x36)보다 크므로 본체 기준으로 바깥에 겹쳐 그립니다.
 *
 * @param className - 부모 기준 위치(예: `-top-5 right-[30px]`)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <div className="relative">
 *   <Button>...</Button>
 *   <RecentLoginBadge className="-top-5 right-[30px]" />
 * </div>
 * ```
 */
const RecentLoginBadge = ({ className }: { className?: string }) => {
  const t = useTranslations("Login");

  return (
    <span className={cn("pointer-events-none absolute h-9 w-[82px]", className)}>
      <Icon
        name="RecentLoginBubble"
        width={98}
        height={52}
        className="absolute -left-2 top-[-7px] max-w-none"
      />
      <span className="relative flex h-[30px] items-center justify-center text-caption1-medium text-brand-strong-default">
        {t("recentLogin")}
      </span>
    </span>
  );
};

export default RecentLoginBadge;
