"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/utils";
import {
  FEED_PARAM,
  FEED_PARAM_VALUE,
  MAP_FILTER_CHIPS,
  MARKER_ID,
  PLACE_FILTER_PARAM,
  PLACE_ID_PARAM,
  POST_TYPE,
} from "../../_constants/HOME_CONST";

type MapFilterChip = (typeof MAP_FILTER_CHIPS)[number];

/** 칩이 여는 왼쪽 패널을 정하는 쿼리 키. 칩을 바꾸면 함께 비운다. */
const MODE_KEYS = [FEED_PARAM, POST_TYPE, PLACE_FILTER_PARAM, PLACE_ID_PARAM, MARKER_ID];

const isChipSelected = (chip: MapFilterChip, params: Pick<URLSearchParams, "get">) => {
  if ("place" in chip) return params.get(PLACE_FILTER_PARAM) === chip.place;
  return params.get(FEED_PARAM) === FEED_PARAM_VALUE && params.get(POST_TYPE) === chip.postType;
};

/**
 * 지도 왼쪽 위에 떠 있는 분실물, 발견물, 팝업, 카페, 맛집 칩 목록입니다.
 *
 * @remarks
 * - 칩을 누르면 FI-FE `MainSearchChipList`와 같은 쿼리를 토글하고, 같은 칩을 다시 누르면 해제합니다.
 * - 팝업·카페·맛집은 `?place=`를 바꿔 왼쪽 패널을 장소 목록으로 바꿉니다.
 * - 분실물·발견물은 `?feed=post&post-type=`로 선택 상태만 바꾸며, 왼쪽 패널은 그대로입니다.
 * - 다른 칩으로 바꾸면 이전 칩의 쿼리와 마커 게시글 요약(`?marker-id=`)을 함께 비웁니다.
 * - 장소 핀을 고른 채(`?place-id=`) 다른 장소 칩을 누르면 고른 장소는 남겨, 장소 선택 패널을 유지한 채 동네 정보만 그 칩의 장소로 바꿉니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <div className="relative">
 *   <HomeMapFilterChips />
 * </div>
 * ```
 */
const HomeMapFilterChips = () => {
  const t = useTranslations("HomeMapFilterChips");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleClick = (chip: MapFilterChip) => {
    const params = new URLSearchParams(searchParams.toString());
    const wasSelected = isChipSelected(chip, params);

    const keepsPlace = "place" in chip && !wasSelected && params.has(PLACE_ID_PARAM);

    // 핀을 고른 채 다른 장소 칩을 누르면 고른 장소(`place-id`)는 남겨 장소 선택 패널을 유지한다.
    MODE_KEYS.filter((key) => !(keepsPlace && key === PLACE_ID_PARAM)).forEach((key) =>
      params.delete(key)
    );

    if (!wasSelected) {
      if ("place" in chip) {
        params.set(PLACE_FILTER_PARAM, chip.place);
      } else {
        params.set(FEED_PARAM, FEED_PARAM_VALUE);
        params.set(POST_TYPE, chip.postType);
      }
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div role="group" aria-label={t("ariaLabel")} className="absolute left-6 top-8 z-10 flex gap-1">
      {MAP_FILTER_CHIPS.map((chip) => {
        const isSelected = isChipSelected(chip, searchParams);

        return (
          <button
            key={chip.type}
            type="button"
            aria-pressed={isSelected}
            onClick={() => handleClick(chip)}
            className={cn(
              // Figma 칩은 테두리를 안쪽에 그려 너비가 바뀌지 않으므로, 좌우 여백(18px)에서 테두리 1px를 뺀다.
              "flex h-10 shrink-0 items-center gap-1 rounded-full border px-[17px]",
              "whitespace-nowrap text-body1-semibold text-neutralInversed-normal-default",
              "shadow-[0_0_5px_rgba(0,0,0,0.1)] transition-colors",
              // Figma 선택 테두리(#1eb87b)는 대응하는 테두리 토큰이 없어 값을 그대로 쓴다.
              isSelected
                ? "border-[#1eb87b] bg-fill-brand-subtle-default_2"
                : "border-transparent bg-white"
            )}
          >
            <Image
              src={chip.icon}
              alt=""
              width={chip.width}
              height={chip.height}
              draggable={false}
            />
            {t(chip.type)}
          </button>
        );
      })}
    </div>
  );
};

export default HomeMapFilterChips;
