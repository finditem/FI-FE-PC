"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { PostItemCard } from "@/components/domain";
import type { PostItemCardPost } from "@/components/domain";

// Figma `Related Items Carousel`의 카드는 170px 너비에 16px 간격이다.
const CARD_STEP = 170 + 16;

const NAV_BUTTONS = [
  { direction: -1, label: "previous", icon: "ChevronLeft" },
  { direction: 1, label: "next", icon: "ChevronRight" },
] as const;

/**
 * 게시글 상세 맨 아래의 비슷한 분실물 구역입니다. Figma `FNC-029_게시글_상세조회_PC`의 `Related Items Section`을 따릅니다.
 *
 * @remarks
 * - 제목 줄 오른쪽에 이전·다음 버튼(40px 칸에 30px 아이콘)을 두고, 그 아래 20px 띄워 공통 `PostItemCard`를 170px 너비, 16px 간격으로 한 줄에 늘어놓습니다.
 * - 구역 너비를 넘는 카드는 시안처럼 잘라 보여 주고, 이전·다음 버튼을 누르면 한 화면에 다 보이는 카드 수만큼 부드럽게 넘깁니다.
 * - 끝에서 더 넘기면 브라우저 스크롤처럼 그 자리에 멈춥니다.
 *
 * @param items - 보여 줄 비슷한 게시글
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <SimilarItemsSection items={MOCK_LIST_DETAIL_SIMILAR_ITEMS} />
 * ```
 */
const SimilarItemsSection = ({ items }: { items: readonly PostItemCardPost[] }) => {
  const t = useTranslations("SimilarItemsSection");
  const listRef = useRef<HTMLUListElement>(null);

  const move = (direction: -1 | 1) => {
    const list = listRef.current;
    if (!list) return;

    const visibleCount = Math.max(Math.floor(list.clientWidth / CARD_STEP), 1);
    list.scrollBy({ left: direction * visibleCount * CARD_STEP, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="similar-items-title" className="flex flex-col gap-5">
      <div className="flex h-10 items-center justify-between">
        <h2 id="similar-items-title" className="text-h2-medium text-layout-header-default">
          {t("title")}
        </h2>
        {/* Figma `Related Items Navigation`은 버튼 오른쪽에 20px을 비워 둔다. */}
        <div className="flex gap-2 pr-5">
          {NAV_BUTTONS.map(({ direction, label, icon }) => (
            <button
              key={label}
              type="button"
              aria-label={t(label)}
              onClick={() => move(direction)}
              className="size-10 text-neutral-normal-default flex-center"
            >
              <Icon name={icon} size={30} />
            </button>
          ))}
        </div>
      </div>

      {/* 넘친 카드를 가리면 카드 그림자도 잘려서, 8px 여백을 두고 같은 크기의 음수 바깥 여백으로 카드 자리를 되돌린다. */}
      <ul ref={listRef} className="-m-2 flex gap-4 overflow-x-hidden p-2">
        {items.map((item) => (
          <li key={item.postId} className="w-[170px] shrink-0">
            <PostItemCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SimilarItemsSection;
