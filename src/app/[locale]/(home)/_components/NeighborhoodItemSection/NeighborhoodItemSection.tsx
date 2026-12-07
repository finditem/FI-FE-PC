import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import HomeItemCard from "../HomeItemCard/HomeItemCard";
import { FEED_PARAM, FEED_PARAM_VALUE } from "../../_constants/HOME_CONST";
import type { HomeItem } from "../../_types/HomeItem";

/**
 * 동네 분실물 보관함 섹션입니다. 제목과 더보기 링크, 게시글 카드 3열 목록을 보여 줍니다.
 *
 * @remarks
 * - 더보기는 `?feed=post`를 붙여 왼쪽 패널을 게시글 목록(`PostFeedPanel`)으로 바꿉니다.
 *
 * @param items - 보여 줄 게시글 목록. Figma 기준 6개(2줄)를 넘기면 줄이 늘어납니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <NeighborhoodItemSection items={items} />
 * ```
 */
const NeighborhoodItemSection = ({ items }: { items: readonly HomeItem[] }) => {
  const t = useTranslations("NeighborhoodItemSection");

  return (
    <section className="flex w-full flex-col gap-7">
      <div className="flex items-center justify-between">
        <h2 className="text-h1-bold text-labelsVibrant-primary">{t("title")}</h2>
        <Link
          href={{ pathname: "/", query: { [FEED_PARAM]: FEED_PARAM_VALUE } }}
          className="flex items-center text-body1-semibold text-neutral-strong-default"
        >
          {t("more")}
          <Icon name="ChevronRight" size={20} />
        </Link>
      </div>

      <ul className="grid grid-cols-3 gap-x-[15px] gap-y-7">
        {items.map((item) => (
          <li key={item.postId}>
            <HomeItemCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default NeighborhoodItemSection;
