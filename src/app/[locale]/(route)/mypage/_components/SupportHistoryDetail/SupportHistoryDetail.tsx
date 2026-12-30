import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import type { SupportHistoryAnswer, SupportHistoryRecord } from "../../_types/SupportHistoryTypes";
import AdminAnswerCard from "./_internal/AdminAnswerCard/AdminAnswerCard";
import SupportHistoryCard from "./_internal/SupportHistoryCard/SupportHistoryCard";

interface SupportHistoryDetailProps {
  /** 뒤로 가기 버튼 옆에 그릴 화면 제목 */
  title: string;
  /** 뒤로 가기 버튼이 옮겨 갈 목록 주소 */
  listHref: string;
  /** 신고나 문의 한 건 */
  record: SupportHistoryRecord;
  /** 번역된 처리 상태 문구 */
  statusLabel: string;
  /** 신고나 문의 내용 구역의 제목 */
  recordHeading: string;
  /** 관리자 답변 구역의 제목 */
  answerHeading: string;
  /** 관리자 답변. 아직 없으면 `null`이고, 답변 구역을 그리지 않습니다. */
  answer: SupportHistoryAnswer | null;
}

const DetailSection = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <section className="flex flex-col gap-4">
    <h2 className="text-h3-semibold font-bold text-layout-header-default">{heading}</h2>
    {children}
  </section>
);

/**
 * 신고와 문의의 상세 화면입니다. Figma 상세 시안(22758:235008, 22758:236502)을 따릅니다.
 *
 * @remarks
 * - 위에서부터 뒤로 가기 줄, 접수한 내용, 관리자 답변 순서로 그립니다.
 * - 뒤로 가기는 브라우저 기록 대신 목록 주소로 옮깁니다. 알림이나 주소로 바로 들어와도 목록으로 갈 수 있습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <SupportHistoryDetail
 *   title={t("title")}
 *   listHref="/mypage/reports"
 *   record={report}
 *   statusLabel={t("status.RESOLVED")}
 *   recordHeading={t("targetHeading")}
 *   answerHeading={t("resultHeading")}
 *   answer={report.answer}
 * />
 * ```
 */
const SupportHistoryDetail = ({
  title,
  listHref,
  record,
  statusLabel,
  recordHeading,
  answerHeading,
  answer,
}: SupportHistoryDetailProps) => {
  const t = useTranslations("MyPageSupportHistoryDetail");

  return (
    <>
      <div className="flex items-center py-2.5">
        <Link href={listHref} aria-label={t("backLabel")} className="shrink-0">
          <Icon name="MypageBack" size={40} className="text-neutral-normal-default" />
        </Link>
        <h1 className="text-h3-semibold text-neutral-strong-default2">{title}</h1>
      </div>

      <div className="mt-[22px] flex flex-col gap-8">
        <DetailSection heading={recordHeading}>
          <SupportHistoryCard record={record} statusLabel={statusLabel} />
        </DetailSection>

        {answer && (
          <DetailSection heading={answerHeading}>
            <AdminAnswerCard answer={answer} />
          </DetailSection>
        )}
      </div>
    </>
  );
};

export default SupportHistoryDetail;
