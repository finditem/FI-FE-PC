import Image from "next/image";
import { useTranslations } from "next-intl";
import { MAX_TEMPERATURE } from "@/constants/MAX_TEMPERATURE";
import { cn } from "@/utils";
import { FIRST_TEMPERATURE, SUMMARY_CARD_STYLE } from "../../_constants/TEMPERATURE";
import { getTemperatureTier } from "../../_utils/getTemperatureTier/getTemperatureTier";

/** 온도 막대의 회색 바탕과 초록 채움이 함께 쓰는 모양 */
const BAR_STYLE = "absolute left-0 top-[4.5px] h-[11px] rounded-full";

const toPercent = (value: number) =>
  `${(Math.min(Math.max(value, 0), MAX_TEMPERATURE) / MAX_TEMPERATURE) * 100}%`;

/**
 * 나의 찾길 온도를 숫자, 안내 문구, 막대로 보여 주는 카드입니다. Figma `FNC-042_후기_찾길온도_PC`(21285:166062)를 따릅니다.
 *
 * @remarks
 * - 막대와 첫 온도 표시는 사이드 패널처럼 온도를 최댓값(99)으로 나눈 비율에 놓습니다. Figma 막대 길이는 어림으로 그린 것이라 따르지 않습니다.
 * - 안내 문구는 FI-FE의 온도 구간 여섯 개를 따릅니다. 시안에는 첫 온도(36.5℃)만 있어 색은 구간과 관계없이 초록색입니다.
 *
 * @param temperature - 찾길 온도 (0~99)
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <TemperatureSummaryCard temperature={36.5} />
 * ```
 */
const TemperatureSummaryCard = ({ temperature }: { temperature: number }) => {
  const t = useTranslations("MyPageTemperatureSummaryCard");
  const percent = toPercent(temperature);

  return (
    <section className={cn(SUMMARY_CARD_STYLE, "flex flex-col gap-2")}>
      <h2 className="text-body2-semibold text-labelsVibrant-primary">{t("title")}</h2>
      <div className="flex items-center gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="flex items-end text-title1-bold text-brand-strongUseThis-default">
            {temperature.toFixed(1)}
            <span className="text-[22px] font-semibold leading-[150%]">℃</span>
          </p>
          <p className="text-body2-regular text-labelsVibrant-primary">
            {t(`message.${getTemperatureTier(temperature)}`)}
          </p>
          <div aria-hidden={true} className="relative h-5">
            <div className={cn(BAR_STYLE, "w-full bg-layout_3depth")} />
            <div
              className={cn(BAR_STYLE, "bg-gradient-to-r from-[#bcebd1] to-[#81dab0]")}
              style={{ width: percent }}
            />
            <div
              className="absolute top-0 size-5 -translate-x-1/2 rounded-full border-2 border-fg-brand-strong-default bg-white shadow-[0_2px_4px_#93dfba,0_0_2px_#009e53]"
              style={{ left: percent }}
            />
          </div>
          <div className="relative h-6 text-caption1-medium text-labelsVibrant-secondary">
            <span className="absolute bottom-0 left-0">0℃</span>
            <span
              className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap flex-col-center"
              style={{ left: toPercent(FIRST_TEMPERATURE) }}
            >
              <span
                aria-hidden={true}
                className="-mb-0.5 size-2.5 bg-labelsVibrant-tertiary [clip-path:polygon(50%_0,93.3%_75%,6.7%_75%)]"
              />
              {t("firstTemperature", { value: FIRST_TEMPERATURE.toFixed(1) })}
            </span>
            <span className="absolute bottom-0 right-0">{MAX_TEMPERATURE}℃</span>
          </div>
        </div>
        <Image
          src="/mypage/temperature-character.webp"
          alt=""
          width={86}
          height={111}
          className="shrink-0"
        />
      </div>
    </section>
  );
};

export default TemperatureSummaryCard;
