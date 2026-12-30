import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { GUIDE_BOX_STYLE } from "../../_constants/TEMPERATURE";

/** 온도가 바뀌는 활동과 건당 온도. 문구는 `MyPageTemperatureGuide` 네임스페이스의 `rules.{key}`에서 찾는다. */
const TEMPERATURE_RULES = [
  { key: "foundPost", delta: 0.5, iconName: "MypageTemperatureFoundPost" },
  { key: "returned", delta: 2, iconName: "MypageTemperatureReturned" },
  { key: "review", delta: 1, iconName: "MypageTemperatureReview" },
  { key: "penalty", delta: -1, iconName: "AlertCircle" },
] as const;

/**
 * 표 한 줄의 위아래 여백과 구분선. 구분선 1px이 높이에 들어가므로 아래 여백을 16px에서 1px 줄인다.
 * 표의 칸에는 브라우저 기본 여백 1px이 있어 쓰지 않는 쪽도 0으로 지정한다.
 */
const CELL_STYLE =
  "border-b border-divider-default pb-[15px] pl-0 pt-2 font-normal group-first:pt-0";

/** Figma 감점 글자와 아이콘 색(#ff383c)은 쓸 수 있는 토큰이 없어 값을 그대로 쓴다. */
const PENALTY_COLOR = "text-[#ff383c]";

/**
 * 찾길온도의 뜻과 온도가 오르내리는 기준을 표로 설명합니다. FI-FE `TemperatureInfoSheet`의 내용을 PC 시안에 맞춰 화면 안에 펼쳤습니다.
 *
 * @remarks
 * - 구분선은 시안처럼 회색 상자의 오른쪽 끝까지 이어집니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <TemperatureGuide />
 * ```
 */
const TemperatureGuide = () => {
  const t = useTranslations("MyPageTemperatureGuide");

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <h2 className="text-h2-bold text-layout-header-default">{t("title")}</h2>
        <p className="text-body2-regular text-layout-body-default">{t("description")}</p>
      </div>

      <div className={GUIDE_BOX_STYLE}>
        <table className="w-full border-separate border-spacing-0 text-left text-labelsVibrant-primary">
          <thead>
            <tr>
              <th scope="col" className="p-0 pb-4 text-body1-semibold font-bold">
                {t("columnItem")}
              </th>
              <th scope="col" className="p-0 pb-4 pr-[30px] text-right text-body2-regular">
                {t("columnValue")}
              </th>
            </tr>
          </thead>
          <tbody>
            {TEMPERATURE_RULES.map(({ key, delta, iconName }) => {
              const isPenalty = delta < 0;

              return (
                <tr key={key} className="group">
                  <th scope="row" className={cn(CELL_STYLE, "pr-0")}>
                    <span className="flex items-center gap-4">
                      <span
                        className={cn(
                          "size-10 shrink-0 rounded-[10px] flex-center",
                          isPenalty
                            ? cn(PENALTY_COLOR, "bg-fill-accent-lostBtn")
                            : "bg-fill-brand-subtle-default"
                        )}
                      >
                        <Icon name={iconName} size={20} />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="text-body2-semibold">{t(`rules.${key}.title`)}</span>
                        <span className="text-caption1-regular text-labelsVibrant-secondary">
                          {t(`rules.${key}.description`)}
                        </span>
                      </span>
                    </span>
                  </th>
                  <td className={cn(CELL_STYLE, "whitespace-nowrap pr-[30px] text-right")}>
                    <span
                      className={cn(
                        "text-body1-semibold",
                        isPenalty ? PENALTY_COLOR : "text-brand-strongUseThis-default"
                      )}
                    >
                      {!isPenalty && "+"}
                      {delta.toFixed(1)}℃
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="pr-[30px] text-caption1-regular text-layout-body-default">{t("note")}</p>
      </div>
    </section>
  );
};

export default TemperatureGuide;
