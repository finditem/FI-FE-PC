"use client";
"use no memo";

import { useId, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import type { ReportTargetType } from "@/types/ReportType";
import Button from "../../Buttons/Button/Button";
import Icon from "../../Icon/Icon";
import InputField from "../../Input/InputField/InputField";
import ModalLayout from "../_internal/ModalLayout/ModalLayout";
import ReportReasonSelect from "./_internal/ReportReasonSelect/ReportReasonSelect";
import type { ReportReason } from "./REPORT_REASONS";

const MAX_REASON_LENGTH = 300;

interface ReportFormValues {
  reason: string;
}

// TODO(수현): 신고 API(`POST /reports`)를 옮길 때 실제 요청으로 바꾸고, 이미 신고한 대상(409)과 실패 토스트를 FI-FE `useReport`처럼 나눈다.
const requestReport = async (_payload: {
  targetType: ReportTargetType;
  targetId: number;
  reportType: ReportReason;
  reason: string;
}) => {};

/**
 * 게시글·댓글·채팅·사용자를 신고하는 모달입니다. Figma `FNC-046_신고차단_신고_PC`와 FI-FE `ReportModal`을 따릅니다.
 *
 * @remarks
 * - 어두운 배경 위 420px, 모서리 24px 카드에 제목과 닫기, 신고 사유(필수), 신고 내용(선택, 300자), 취소·차단 및 신고하기 버튼을 둡니다.
 * - 신고 사유를 고르기 전에는 차단 및 신고하기 버튼이 비활성입니다. 신고 내용이 공백뿐이면 빈 문자열로 보냅니다.
 * - 신고가 접수되면 성공 토스트를 띄우고 입력값을 비운 뒤 `onClose`를 호출합니다.
 * - 닫기, 취소, 배경 클릭, Esc는 입력값을 비우고 `onClose`를 호출합니다.
 *
 * @author hyungjun
 * @author suhyeon (PC)
 */

interface ReportModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (닫기, 취소, 배경 클릭, Esc, 신고 접수 후) */
  onClose: () => void;
  /** 신고 API에 넘길 대상 종류 */
  targetType: ReportTargetType;
  /** 신고 API에 넘길 대상 ID */
  targetId: number;
}

/**
 * @example
 * ```tsx
 * <ReportModal
 *   isOpen={isReportOpen}
 *   onClose={() => setIsReportOpen(false)}
 *   targetType="POST"
 *   targetId={post.postId}
 * />
 * ```
 */

const ReportModal = ({ isOpen, onClose, targetType, targetId }: ReportModalProps) => {
  const t = useTranslations("ReportModal");
  const { addToast } = useToast();
  const titleId = useId();
  const [reportType, setReportType] = useState<ReportReason | null>(null);
  const [isPending, setIsPending] = useState(false);
  const methods = useForm<ReportFormValues>({ mode: "onChange", defaultValues: { reason: "" } });

  const close = () => {
    methods.reset();
    setReportType(null);
    onClose();
  };

  const onSubmit = async ({ reason }: ReportFormValues) => {
    if (!reportType || isPending) return;

    setIsPending(true);
    try {
      await requestReport({
        targetType,
        targetId,
        reportType,
        reason: reason.trim() ? reason : "",
      });
      addToast(t("submitSuccess"), "success");
      close();
    } catch {
      addToast(t("submitError"), "error");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={close}
      labelledBy={titleId}
      roundedClassName="rounded-3xl"
      className="w-[420px]"
    >
      <div className="flex items-center justify-between pb-6 pl-6 pr-8 pt-6">
        <h2 id={titleId} className="text-h2-bold text-labelsVibrant-primary">
          {t("title")}
        </h2>
        <button
          type="button"
          aria-label={t("close")}
          onClick={close}
          className="text-neutralInversed-normal-default"
        >
          <Icon name="X01" size={20} />
        </button>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-8 px-7">
            <ReportReasonSelect value={reportType} onChange={setReportType} />
            <InputField
              name="reason"
              label={t("detailsLabel")}
              labelClassName="text-body2-medium text-layout-body-default"
              placeholder={t("detailsPlaceholder")}
              maxLength={MAX_REASON_LENGTH}
            />
          </div>

          <div className="flex gap-[15px] px-7 pb-6 pt-4">
            {/* 시안의 취소 버튼은 테두리 없는 회색 바탕이라 공통 Button 변형에 없어 ConfirmModal과 같은 클래스로 그린다. */}
            <Button
              ignoreBase
              onClick={close}
              className="h-12 w-[108px] shrink-0 rounded-[10px] text-body1-semibold text-neutral-normal-default transition-colors duration-150 bg-fill-neutral-strong-default flex-center hover:text-neutral-normal-hover hover:bg-fill-neutral-strong-hover active:text-neutral-normal-pressed active:bg-fill-neutral-strong-pressed"
            >
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              size="big"
              disabled={!reportType}
              loading={isPending}
              className="flex-1"
            >
              {t("submit")}
            </Button>
          </div>
        </form>
      </FormProvider>
    </ModalLayout>
  );
};

export default ReportModal;
