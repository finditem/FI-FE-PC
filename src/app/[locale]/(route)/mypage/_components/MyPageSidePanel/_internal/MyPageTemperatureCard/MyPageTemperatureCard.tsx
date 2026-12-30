import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import { MAX_TEMPERATURE } from "../../../../_constants/TEMPERATURE";

/** 온도 막대의 회색 바탕과 초록 채움이 함께 쓰는 모양 */
const BAR_STYLE = "absolute left-0 top-1 h-2 rounded-full";

/**
 * 사이드 패널의 찾길 온도 카드입니다. 누르면 찾길 온도 화면으로 이동합니다.
 *
 * @remarks
 * - 막대는 FI-FE처럼 온도를 최댓값(99)으로 나눈 비율만큼 채우고, 채운 끝에 흰 손잡이를 둡니다.
 *   Figma 막대 길이는 36.5℃를 어림으로 그린 것이라 따르지 않습니다.
 * - 막대는 180px이 기본이며, 영어처럼 제목이 길면 막대가 줄어듭니다.
 *
 * @param temperature - 찾길 온도 (0~99)
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageTemperatureCard temperature={36.5} />
 * ```
 */
const MyPageTemperatureCard = ({ temperature }: { temperature: number }) => {
  const t = useTranslations("MyPageTemperatureCard");
  const percent = (Math.min(Math.max(temperature, 0), MAX_TEMPERATURE) / MAX_TEMPERATURE) * 100;

  return (
    <Link
      href="/mypage/temperature"
      className="flex h-[72px] items-center gap-3 rounded-2xl border-[0.5px] border-labelsVibrant-quaternary px-[14.5px] transition-colors duration-200 ease-out bg-fill-neutral-normal-default hover:bg-fill-neutral-subtle-hover"
    >
      <span className="shrink-0 text-body2-semibold text-neutral-strong-default">{t("title")}</span>
      <span aria-hidden={true} className="relative h-4 w-[180px] min-w-0">
        <span className={cn(BAR_STYLE, "w-full bg-layout_3depth")} />
        <span
          className={cn(BAR_STYLE, "bg-gradient-to-r from-[#bcebd1] to-[#81dab0]")}
          style={{ width: `${percent}%` }}
        />
        <span
          className="absolute top-0 size-4 -translate-x-1/2 rounded-full bg-white shadow-[0_2px_4px_#93dfba,0_0_2px_#009e53]"
          style={{ left: `${percent}%` }}
        />
      </span>
      <span className="flex shrink-0 items-center gap-1">
        <span className="flex items-baseline text-[16px] font-bold leading-[130%] text-brand-strongUseThis-default">
          {temperature.toFixed(1)}
          <span className="text-[9px] font-semibold">℃</span>
        </span>
        <Icon name="ChevronRight" size={24} className="text-neutral-strong-default" />
      </span>
    </Link>
  );
};

export default MyPageTemperatureCard;
