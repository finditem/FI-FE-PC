"use client";

import { useId } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button, ModalLayout } from "@/components/common";

// 공통 `ConfirmModal`의 취소 버튼과 같은 회색 바탕 버튼. 이 팝업은 두 버튼 너비가 달라(104px, 160px) ConfirmModal을 쓰지 않는다.
const CONFIRM_BUTTON_STYLE =
  "h-12 w-[104px] rounded-[10px] text-body1-semibold text-neutral-normal-default transition-colors duration-150 bg-fill-neutral-strong-default flex-center hover:text-neutral-normal-hover hover:bg-fill-neutral-strong-hover active:text-neutral-normal-pressed active:bg-fill-neutral-strong-pressed";

interface ReviewCompleteModalProps {
  /** 팝업 열림 여부 */
  isOpen: boolean;
  /** '확인', 배경 클릭, Esc를 눌렀을 때 호출합니다. */
  onConfirm: () => void;
  /** '보낸 후기 보기'를 눌렀을 때 호출합니다. */
  onViewSentReview: () => void;
}

/**
 * 후기를 남긴 뒤 띄우는 완료 팝업입니다. Figma `FNC-040_후기_작성_완료팝업_PC`(21713:189151)를 따릅니다.
 *
 * @remarks
 * - #333333 66% 배경 위 320px 카드에 76x72px 그림, 두 줄 제목, 안내 문구, '확인'(104px)과 '보낸 후기 보기'(160px) 버튼을 둡니다.
 * - 배경 클릭과 Esc도 '확인'과 같게 처리합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReviewCompleteModal
 *   isOpen={isCompleteOpen}
 *   onConfirm={() => router.back()}
 *   onViewSentReview={() => router.push("/mypage/reviews?tab=sent")}
 * />
 * ```
 */
const ReviewCompleteModal = ({ isOpen, onConfirm, onViewSentReview }: ReviewCompleteModalProps) => {
  const t = useTranslations("ReviewCompleteModal");
  const titleId = useId();
  const descriptionId = useId();

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onConfirm}
      labelledBy={titleId}
      describedBy={descriptionId}
      dimClassName="bg-[#333333]/[0.66]"
      className="w-80 gap-6 p-6"
    >
      <div className="gap-4 flex-col-center">
        <Image src="/review/review-thanks.webp" alt="" width={76} height={72} />
        <div className="gap-1 text-center flex-col-center">
          <h2
            id={titleId}
            className="whitespace-pre-line text-h3-semibold text-layout-header-default"
          >
            {t("title")}
          </h2>
          <p id={descriptionId} className="text-body2-regular text-layout-body-default">
            {t("description")}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button ignoreBase onClick={onConfirm} className={CONFIRM_BUTTON_STYLE}>
          {t("confirm")}
        </Button>
        <Button size="big" onClick={onViewSentReview} className="flex-1">
          {t("viewSentReview")}
        </Button>
      </div>
    </ModalLayout>
  );
};

export default ReviewCompleteModal;
