import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MOCK_MYPAGE_REPORTS } from "@/mock/data";
import SupportHistoryDetail from "../../../_components/SupportHistoryDetail/SupportHistoryDetail";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // TODO(지권): 신고 상세 API(`useGetReportById`)를 옮길 때 mock 대신 응답으로 그린다.
  const report = MOCK_MYPAGE_REPORTS.find((item) => String(item.id) === id);

  if (!report) notFound();

  const t = await getTranslations("MyPageReports");
  const tReason = await getTranslations("ReportReasons");

  return (
    <SupportHistoryDetail
      title={t("title")}
      listHref="/mypage/reports"
      record={{ ...report, title: tReason(report.reason) }}
      statusLabel={t(`status.${report.status}`)}
      recordHeading={t("targetHeading")}
      answerHeading={t("resultHeading")}
      answer={report.answer}
    />
  );
}
