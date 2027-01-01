"use client";

import { useTranslations } from "next-intl";
import { CheckBox } from "@/components/common";
import { cn } from "@/utils";
import type { ReviewHelpItemValue } from "../../../../_types/ReviewHelpItemValue";

const HELP_ITEMS: ReviewHelpItemValue[] = [
  "kind",
  "trustworthy",
  "quickResponse",
  "safeKeeping",
  "helpfulInfo",
];

/** Figma 안내 문구 '최대 3개 선택이 가능합니다.'의 개수 */
const MAX_HELP_ITEMS = 3;

interface ReviewHelpChecklistProps {
  /** 고른 도움 항목 */
  value: ReviewHelpItemValue[];
  /** 항목을 누를 때마다 바뀐 목록과 함께 호출합니다. */
  onChange: (value: ReviewHelpItemValue[]) => void;
}

/**
 * 받은 도움을 고르는 체크리스트입니다. Figma `FNC-040_후기_작성_선택_PC`의 `Help` 목록을 따릅니다.
 *
 * @remarks
 * - 420px 두 칸에 항목을 차례로 채우고, 줄 높이 37px, 줄 간격 24px입니다.
 * - 체크 칸은 28px이고, 고른 항목은 글자를 초록으로 바꿉니다. 체크 아이콘은 Figma와 모양이 같은 공통 `Check`를 Figma 크기(12.44x9.33px)에 맞춰 키웁니다. 색은 고르지 않았을 때 흰색, 골랐을 때 `#F6FFFC`입니다.
 * - 최대 3개까지 고를 수 있습니다. 3개를 고른 뒤에는 고른 항목을 풀기 전까지 다른 항목을 더 고를 수 없습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReviewHelpChecklist value={helpItems} onChange={setHelpItems} />
 * ```
 */
const ReviewHelpChecklist = ({ value, onChange }: ReviewHelpChecklistProps) => {
  const t = useTranslations("ReviewWritePage");
  const isFull = value.length >= MAX_HELP_ITEMS;

  const toggleItem = (item: ReviewHelpItemValue) => {
    if (value.includes(item)) {
      onChange(value.filter((selected) => selected !== item));
      return;
    }
    if (!isFull) onChange([...value, item]);
  };

  return (
    <div className="grid grid-cols-2 gap-y-6">
      {HELP_ITEMS.map((item) => {
        const isChecked = value.includes(item);

        return (
          // 공통 `cn`은 클래스를 합치기만 해서, CheckBox 기본 클래스(모서리, 아이콘 높이·색, 글자)를 덮는 값에는 `!`를 붙인다.
          <div key={item} className="flex h-[37px] items-center">
            <CheckBox
              id={`review-help-${item}`}
              label={t(`helpItems.${item}`)}
              checked={isChecked}
              onChange={() => toggleItem(item)}
              boxSize="size-7 !rounded-[4.67px]"
              iconSize={cn(
                "!h-[9.33px] w-[14px]",
                isChecked ? "!text-brand-subtle-default" : "!text-white"
              )}
              textStyle="!ml-3 !text-h3-semibold peer-checked:!text-brand-normal-default"
            />
          </div>
        );
      })}
    </div>
  );
};

export default ReviewHelpChecklist;
