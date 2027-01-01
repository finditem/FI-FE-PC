"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { RequiredText } from "@/components/common";
import { BASE_STYLES, VARIANT_STYLES } from "@/components/common/Buttons/Button/constantButton";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/utils";
import type { ReviewFeelingValue } from "../../_types/ReviewFeelingValue";
import type { ReviewHelpItemValue } from "../../_types/ReviewHelpItemValue";
import ReviewCompleteModal from "./_internal/ReviewCompleteModal/ReviewCompleteModal";
import ReviewFeelingSelect from "./_internal/ReviewFeelingSelect/ReviewFeelingSelect";
import ReviewHelpChecklist from "./_internal/ReviewHelpChecklist/ReviewHelpChecklist";

/** FI-FE 후기 입력칸과 같은 최대 글자 수 */
const REVIEW_CONTENT_MAX_LENGTH = 300;

const SECTION_TITLE_STYLE = "text-h2-bold text-labelsVibrant-primary";
const REQUIRED_MARK_STYLE = "ml-1 align-top text-body2-medium text-system-success";
const FOOTER_BUTTON_STYLE = cn(BASE_STYLES, "h-14 text-h3-semibold");

interface ReviewWriteFormProps {
  /** 인사 문구에 넣을 내 닉네임 */
  myNickname: string;
  /** 인사 문구에 넣을 채팅 상대 닉네임 */
  opponentNickname: string;
}

/**
 * 찾길 후기 작성 폼입니다. Figma `FNC-040_후기_작성_선택_PC`(21631:188111)와 빈 상태 `FNC-040_후기_작성_PC`(21713:188958)를 따릅니다.
 *
 * @remarks
 * - 840px 너비에 제목, 만남 평가, 받은 도움, 후기 입력칸을 64px 간격으로 두고, 화면 아래에 100px 높이의 줄을 붙여 둡니다.
 * - 만남 평가(1개)와 받은 도움(1개 이상)을 골라야 '후기 남기기'가 켜지고, 후기 글은 비워도 됩니다. 꺼진 버튼은 Figma대로 회색입니다.
 * - 취소를 누르면 이전 화면으로 돌아갑니다.
 * - '후기 남기기'를 누르면 완료 팝업을 띄웁니다. 팝업의 '확인'은 이전 화면으로, '보낸 후기 보기'는 마이페이지 보낸 후기 탭으로 옮깁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReviewWriteForm myNickname="성수317" opponentNickname="성수집사" />
 * ```
 */
const ReviewWriteForm = ({ myNickname, opponentNickname }: ReviewWriteFormProps) => {
  const t = useTranslations("ReviewWritePage");
  const router = useRouter();
  const [feeling, setFeeling] = useState<ReviewFeelingValue | null>(null);
  const [helpItems, setHelpItems] = useState<ReviewHelpItemValue[]>([]);
  const [content, setContent] = useState("");
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);

  const canSubmit = feeling !== null && helpItems.length > 0;

  // TODO(수현): 후기 등록 API(FI-FE `usePostReview`)를 옮길 때 감정, 도움 항목, 후기 글을 보내고 성공 응답 뒤에 완료 팝업을 연다.
  const submitReview = () => setIsCompleteOpen(true);

  const confirmComplete = () => {
    setIsCompleteOpen(false);
    router.back();
  };

  const viewSentReview = () => {
    setIsCompleteOpen(false);
    router.push("/mypage/reviews?tab=sent");
  };

  return (
    <>
      <div className="mx-auto flex w-[840px] flex-col gap-16 pb-10 pt-20">
        <h1 className="text-title3-bold text-labelsVibrant-primary">{t("title")}</h1>

        <section className="flex flex-col gap-8">
          <h2 className={SECTION_TITLE_STYLE}>
            {t("greeting", { myNickname, opponentNickname })}
            <RequiredText className={REQUIRED_MARK_STYLE} />
          </h2>
          <ReviewFeelingSelect value={feeling} onChange={setFeeling} />
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <h2 className={SECTION_TITLE_STYLE}>
              {t("helpQuestion")}
              <RequiredText className={REQUIRED_MARK_STYLE} />
            </h2>
            <p className="text-body1-regular text-layout-body-default">{t("helpLimit")}</p>
          </div>
          <ReviewHelpChecklist value={helpItems} onChange={setHelpItems} />
        </section>

        <div className="flex w-[800px] flex-col gap-3.5">
          <label htmlFor="review-content" className="px-1 text-h2-bold text-layout-header-default">
            {t("reviewLabel")}{" "}
            <span className="text-body1-regular text-labelsVibrant-secondary">
              {t("reviewOptional")}
            </span>
          </label>
          <textarea
            id="review-content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={REVIEW_CONTENT_MAX_LENGTH}
            placeholder={t("reviewPlaceholder")}
            className="h-[250px] resize-none rounded-[10px] border border-labelsVibrant-quaternary px-6 py-5 text-h3-medium text-neutral-normal-enteredSelected caret-flatGray-600 outline-none bg-fill-neutral-normal-default placeholder:text-labelsVibrant-secondary"
          />
        </div>
      </div>

      <div className="sticky bottom-0 bg-fill-neutral-normal-default">
        <div className="mx-auto flex h-[100px] w-[840px] items-center justify-between">
          {/* Figma 안내 문구 색 #858585는 토큰에 없어 임의 값으로 쓴다. */}
          <p className="text-h3-regular text-[#858585]">{t("submitHint")}</p>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className={cn(
                FOOTER_BUTTON_STYLE,
                "w-[132px] text-neutral-normal-default bg-fill-neutral-strong-default"
              )}
            >
              {t("cancel")}
            </button>
            {/* Figma `Brand -Solid (PC)`는 공통 Button solid normal과 같고 높이(56px)와 글자(18px)만 크다.
                꺼진 상태만 Figma대로 회색 바탕(#E4E4E4)과 글자(#9D9D9D)로 덮는다. */}
            <button
              type="button"
              disabled={!canSubmit}
              onClick={submitReview}
              className={cn(
                FOOTER_BUTTON_STYLE,
                VARIANT_STYLES.solid.normal,
                "w-[249px] disabled:!text-neutral-normal-disabled disabled:!bg-fill-neutral-strong-disabled"
              )}
            >
              {t("submit")}
            </button>
          </div>
        </div>
      </div>

      <ReviewCompleteModal
        isOpen={isCompleteOpen}
        onConfirm={confirmComplete}
        onViewSentReview={viewSentReview}
      />
    </>
  );
};

export default ReviewWriteForm;
