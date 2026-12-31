"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { UnderlineTabs } from "@/components";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../../_constants/FAQ_ITEMS";
import type { FaqCategory } from "../../_constants/FAQ_ITEMS";
import FaqItem from "./_internal/FaqItem/FaqItem";

/**
 * 분류 탭과 자주 묻는 질문 목록입니다. Figma 자주 묻는 질문 시안(22758:237021)을 따릅니다.
 *
 * @remarks
 * - "전체" 탭은 모든 분류의 질문을 보여 줍니다. 시안의 "전체" 탭에 계정 분류 질문이 들어 있기 때문입니다.
 * - 답변은 한 번에 하나만 펼칩니다. 다른 질문을 누르면 앞서 펼친 답변이 접히고, 탭을 바꿔도 접힙니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <FaqAccordion />
 * ```
 */
const FaqAccordion = () => {
  const t = useTranslations("SupportFaqAccordion");
  const panelId = useId();
  const [category, setCategory] = useState<FaqCategory>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const visibleItems =
    category === "all" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);

  const changeCategory = (next: FaqCategory) => {
    setCategory(next);
    setExpandedId(null);
  };

  return (
    <div>
      <UnderlineTabs
        tabs={FAQ_CATEGORIES.map((value) => ({ value, label: t(`category.${value}`) }))}
        value={category}
        onChange={changeCategory}
        panelId={panelId}
        ariaLabel={t("tabListLabel")}
      />

      <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${category}`}>
        <ul>
          {visibleItems.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isExpanded={expandedId === item.id}
              onToggle={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FaqAccordion;
