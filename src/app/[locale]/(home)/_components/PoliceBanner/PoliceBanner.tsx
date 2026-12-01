import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { POLICE_LOST_ITEMS_HREF } from "../../_constants/HOME_CONST";

/**
 * 경찰청 유실물을 찾길에서 함께 볼 수 있다고 알리는 배너입니다. 버튼을 누르면 경찰청 유실물 화면으로 이동합니다.
 *
 * @remarks
 * - Figma 제목 글꼴(NanumSquare Neo ExtraBold)은 프로젝트에 없어 같은 크기의 Pretendard Bold로 그립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PoliceBanner />
 * ```
 */
const PoliceBanner = () => {
  const t = useTranslations("PoliceBanner");

  return (
    <section className="flex h-[177px] w-full flex-col justify-center gap-5 rounded-2xl px-6 py-[11px] bg-fill-accent-foundItem">
      <div className="flex items-center gap-5">
        <div className="flex h-16 w-[72px] flex-col items-center">
          <Image src="/main/police-emblem.png" alt="" width={46} height={45} />
          <Image src="/main/police-wordmark.png" alt={t("logoAlt")} width={72} height={20} />
        </div>
        <div className="flex flex-col gap-0.5">
          <h2 className="text-h2-bold leading-[30px] tracking-[-0.3px] text-labelsVibrant-primary">
            {t("title")}
          </h2>
          {/* Figma 부제 색(#384b68)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
          <p className="text-body2-medium text-[#384b68]">{t("subtitle")}</p>
        </div>
      </div>

      <Link
        href={POLICE_LOST_ITEMS_HREF}
        className="h-12 w-full gap-2 rounded-[10px] border border-neutral-normal-default bg-[#fdfdfd] px-5 text-body1-semibold text-neutral-strong-default flex-center"
      >
        {t("button")}
        <Icon name="ArrowRightContained" size={20} />
      </Link>
    </section>
  );
};

export default PoliceBanner;
