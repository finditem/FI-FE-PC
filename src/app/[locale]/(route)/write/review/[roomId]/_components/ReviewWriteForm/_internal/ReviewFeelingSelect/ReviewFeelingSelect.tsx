"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import type { ReviewFeelingValue } from "../../../../_types/ReviewFeelingValue";

// 캐릭터마다 그림 폭이 달라 Figma 크기(높이 94px)를 그대로 적는다.
const FEELINGS: { value: ReviewFeelingValue; src: string; width: number }[] = [
  { value: "touched", src: "/review/feeling/touched.webp", width: 56 },
  { value: "grateful", src: "/review/feeling/grateful.webp", width: 76 },
  { value: "heartFlutter", src: "/review/feeling/heart-flutter.webp", width: 56 },
];

interface ReviewFeelingSelectProps {
  /** 고른 감정. 아직 고르지 않았으면 `null` */
  value: ReviewFeelingValue | null;
  /** 감정을 눌렀을 때 그 값과 함께 호출합니다. */
  onChange: (value: ReviewFeelingValue) => void;
}

/**
 * 만남에서 느낀 감정을 하나 고르는 캐릭터 버튼 묶음입니다. Figma `FNC-040_후기_작성_선택_PC`의 `FeedbackTag1`을 따릅니다.
 *
 * @remarks
 * - 128px 원 세 개를 36px 간격으로 두고, 원 8px 아래에 이름을 둡니다.
 * - 고른 감정만 초록 배경과 테두리, 컬러 캐릭터로 보여 줍니다. 나머지는 Figma처럼 같은 컬러 그림에서 채도를 빼서(`grayscale`) 보여 줍니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReviewFeelingSelect value={feeling} onChange={setFeeling} />
 * ```
 */
const ReviewFeelingSelect = ({ value, onChange }: ReviewFeelingSelectProps) => {
  const t = useTranslations("ReviewWritePage");

  return (
    <div role="radiogroup" aria-label={t("feelingsAriaLabel")} className="flex gap-9">
      {FEELINGS.map(({ value: feeling, src, width }) => {
        const isSelected = value === feeling;

        return (
          <button
            key={feeling}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(feeling)}
            className="flex w-32 flex-col items-center gap-2"
          >
            <span
              className={cn(
                "size-32 rounded-full border flex-center",
                isSelected
                  ? "border-flatGreen-200/90 bg-fill-brand-subtle-default"
                  : "border-[transparent] bg-fill-neutral-strong-default"
              )}
            >
              <Image
                src={src}
                alt=""
                width={width}
                height={94}
                className={cn("h-[94px]", !isSelected && "grayscale")}
              />
            </span>
            <span
              className={cn(
                "text-h3-semibold",
                isSelected ? "text-brand-normal-default" : "text-labelsVibrant-secondary"
              )}
            >
              {t(`feelings.${feeling}`)}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ReviewFeelingSelect;
